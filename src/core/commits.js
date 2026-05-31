const fs = require("fs");
const path = require("path");
const { COMMITS_DIR, HEAD_FILE } = require("./constants");
const { readJson, writeJson } = require("../utils/json");
const { hashObject } = require("../utils/hash");

function getHeadCommitId() {
  if (!fs.existsSync(HEAD_FILE)) return null;

  const value = fs.readFileSync(HEAD_FILE, "utf8").trim();
  return value || null;
}

function setHeadCommitId(commitId) {
  fs.writeFileSync(HEAD_FILE, commitId);
}

function getCommit(commitId) {
  if (!commitId) return null;

  const file = path.join(COMMITS_DIR, `${commitId}.json`);

  if (!fs.existsSync(file)) return null;

  return readJson(file, null);
}

function getLastCommit() {
  return getCommit(getHeadCommitId());
}

function getSnapshotFromCommit(commit) {
  return commit?.snapshot || {};
}

function createCommit({ message, snapshot, parent }) {
  const commitData = {
    message,
    date: new Date().toISOString(),
    parent,
    snapshot,
  };

  const commitId = hashObject(commitData).slice(0, 12);
  const commitFile = path.join(COMMITS_DIR, `${commitId}.json`);

  writeJson(commitFile, {
    id: commitId,
    ...commitData,
  });

  setHeadCommitId(commitId);

  return commitId;
}

module.exports = {
  getHeadCommitId,
  setHeadCommitId,
  getCommit,
  getLastCommit,
  getSnapshotFromCommit,
  createCommit,
};
