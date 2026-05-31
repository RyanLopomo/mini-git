const { ensureRepo } = require("../core/repository");
const { getStage, clearStage } = require("../core/staging");
const {
  getHeadCommitId,
  getCommit,
  getSnapshotFromCommit,
  createCommit,
} = require("../core/commits");

function getMessage(args) {
  const messageFlagIndex = args.findIndex((arg) => arg === "-m" || arg === "--message");

  if (messageFlagIndex !== -1) {
    return args.slice(messageFlagIndex + 1).join(" ").trim();
  }

  return args.join(" ").trim();
}

function commit(args) {
  ensureRepo();

  const message = getMessage(args);

  if (!message) {
    console.error("Informe uma mensagem de commit.");
    console.error('Exemplo: minigit commit -m "primeiro commit"');
    return;
  }

  const stage = getStage();
  const stagedFiles = Object.keys(stage);

  if (stagedFiles.length === 0) {
    console.log("Nada para commitar. Use add antes.");
    return;
  }

  const parentId = getHeadCommitId();
  const parentCommit = getCommit(parentId);

  const snapshot = {
    ...getSnapshotFromCommit(parentCommit),
    ...stage,
  };

  const commitId = createCommit({
    message,
    parent: parentId,
    snapshot,
  });

  clearStage();

  console.log(`Commit criado: ${commitId}`);
  console.log(`Mensagem: ${message}`);
}

module.exports = commit;
