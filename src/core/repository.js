const fs = require("fs");
const { REPO_DIR, STAGE_FILE, COMMITS_DIR, HEAD_FILE } = require("./constants");
const { writeJson } = require("../utils/json");

function isRepo() {
  return fs.existsSync(REPO_DIR);
}

function ensureRepo() {
  if (!isRepo()) {
    console.error("Erro: este diretório ainda não é um repositório MiniGit.");
    console.error("Use: minigit init");
    process.exit(1);
  }
}

function createRepo() {
  if (isRepo()) {
    console.log("MiniGit já foi iniciado neste diretório.");
    return;
  }

  fs.mkdirSync(REPO_DIR);
  fs.mkdirSync(COMMITS_DIR);

  writeJson(STAGE_FILE, {});
  fs.writeFileSync(HEAD_FILE, "");

  console.log("Repositório MiniGit iniciado com sucesso.");
}

module.exports = {
  isRepo,
  ensureRepo,
  createRepo,
};
