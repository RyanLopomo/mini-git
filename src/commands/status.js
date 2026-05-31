const { ensureRepo } = require("../core/repository");
const { getStage } = require("../core/staging");
const { getLastCommit, getSnapshotFromCommit } = require("../core/commits");
const { hashContent } = require("../utils/hash");
const { readFileSafe } = require("../utils/files");

function status() {
  ensureRepo();

  const stage = getStage();
  const stagedFiles = Object.keys(stage);

  const lastCommit = getLastCommit();
  const snapshot = getSnapshotFromCommit(lastCommit);
  const trackedFiles = Object.keys(snapshot);

  const modified = [];
  const deleted = [];

  for (const file of trackedFiles) {
    const currentContent = readFileSafe(file);

    if (currentContent === null) {
      deleted.push(file);
      continue;
    }

    const currentHash = hashContent(currentContent);

    if (currentHash !== snapshot[file].hash) {
      modified.push(file);
    }
  }

  console.log("Arquivos no stage:");
  if (stagedFiles.length === 0) {
    console.log("  nenhum");
  } else {
    stagedFiles.forEach((file) => console.log(`  ${file}`));
  }

  console.log("\nArquivos modificados:");
  if (modified.length === 0) {
    console.log("  nenhum");
  } else {
    modified.forEach((file) => console.log(`  ${file}`));
  }

  console.log("\nArquivos deletados:");
  if (deleted.length === 0) {
    console.log("  nenhum");
  } else {
    deleted.forEach((file) => console.log(`  ${file}`));
  }
}

module.exports = status;
