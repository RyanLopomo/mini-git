const { ensureRepo } = require("../core/repository");
const { getHeadCommitId, getCommit } = require("../core/commits");

function log() {
  ensureRepo();

  let commitId = getHeadCommitId();

  if (!commitId) {
    console.log("Nenhum commit encontrado.");
    return;
  }

  while (commitId) {
    const commit = getCommit(commitId);

    if (!commit) {
      break;
    }

    console.log("----------------------------------------");
    console.log(`commit ${commit.id}`);
    console.log(`Data: ${new Date(commit.date).toLocaleString("pt-BR")}`);
    console.log(`Mensagem: ${commit.message}`);

    commitId = commit.parent;
  }
}

module.exports = log;
