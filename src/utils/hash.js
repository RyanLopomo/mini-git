const crypto = require("crypto");

function hashContent(content) {
  return crypto.createHash("sha1").update(content).digest("hex");
}

function hashObject(data) {
  return crypto
    .createHash("sha1")
    .update(JSON.stringify(data))
    .digest("hex");
}

module.exports = {
  hashContent,
  hashObject,
};
