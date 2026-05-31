const { ensureRepo } = require("../core/repository");
const { getStage, saveStage } = require("../core/staging");
const { hashContent } = require("../utils/hash");
const { normalizeFile, readFileSafe, walkFiles } = require("../utils/files");

function add(files) {
  ensureRepo();

  if (files.length === 0) {
    console.error("Informe pelo menos um arquivo para adicionar.");
    console.error("Exemplo: minigit add index.js");
    return;
  }

  const stage = getStage();

  let filesToAdd = files;

  if (files.includes(".")) {
    filesToAdd = walkFiles(".");
  }

  for (const file of filesToAdd) {
    const normalized = normalizeFile(file);
    const content = readFileSafe(normalized);

    if (content === null) {
      console.log(`Ignorado: ${normalized} não existe ou é uma pasta.`);
      continue;
    }

    stage[normalized] = {
      content,
      hash: hashContent(content),
    };

    console.log(`Adicionado ao stage: ${normalized}`);
  }

  saveStage(stage);
}

module.exports = add;
