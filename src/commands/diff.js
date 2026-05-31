const { ensureRepo } = require("../core/repository");
const { getLastCommit, getSnapshotFromCommit } = require("../core/commits");
const { createLineDiff } = require("../core/diff-engine");
const { hashContent } = require("../utils/hash");
const { readFileSafe, normalizeFile } = require("../utils/files");

function diff(files) {
  ensureRepo();

  const lastCommit = getLastCommit();

  if (!lastCommit) {
    console.log("Nenhum commit encontrado para comparar.");
    return;
  }

  const snapshot = getSnapshotFromCommit(lastCommit);
  const filesToCheck = files.length > 0
    ? files.map(normalizeFile)
    : Object.keys(snapshot);

  let foundDiff = false;

  for (const file of filesToCheck) {
    const oldData = snapshot[file];
    const currentContent = readFileSafe(file);

    if (!oldData && currentContent !== null) {
      foundDiff = true;
      console.log(`\nArquivo novo: ${file}`);
      console.log(
        currentContent
          .split("\n")
          .map((line) => `+ ${line}`)
          .join("\n")
      );
      continue;
    }

    if (oldData && currentContent === null) {
      foundDiff = true;
      console.log(`\nArquivo deletado: ${file}`);
      console.log(
        oldData.content
          .split("\n")
          .map((line) => `- ${line}`)
          .join("\n")
      );
      continue;
    }

    if (!oldData || currentContent === null) {
      continue;
    }

    const currentHash = hashContent(currentContent);

    if (currentHash === oldData.hash) {
      continue;
    }

    foundDiff = true;

    console.log(`\ndiff -- ${file}`);
    console.log(createLineDiff(oldData.content, currentContent));
  }

  if (!foundDiff) {
    console.log("Nenhuma diferença encontrada em relação ao último commit.");
  }
}

module.exports = diff;
