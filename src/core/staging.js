const { STAGE_FILE } = require("./constants");
const { readJson, writeJson } = require("../utils/json");

function getStage() {
  return readJson(STAGE_FILE, {});
}

function saveStage(stage) {
  writeJson(STAGE_FILE, stage);
}

function clearStage() {
  writeJson(STAGE_FILE, {});
}

module.exports = {
  getStage,
  saveStage,
  clearStage,
};
