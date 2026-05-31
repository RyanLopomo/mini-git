const path = require("path");

const REPO_DIR = ".minigit";
const STAGE_FILE = path.join(REPO_DIR, "stage.json");
const COMMITS_DIR = path.join(REPO_DIR, "commits");
const HEAD_FILE = path.join(REPO_DIR, "HEAD");

module.exports = {
  REPO_DIR,
  STAGE_FILE,
  COMMITS_DIR,
  HEAD_FILE,
};
