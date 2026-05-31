const fs = require("fs");
const path = require("path");

function normalizeFile(filePath) {
  return filePath.replace(/\\/g, "/");
}

function readFileSafe(filePath) {
  if (!fs.existsSync(filePath)) {
    return null;
  }

  const stat = fs.statSync(filePath);

  if (stat.isDirectory()) {
    return null;
  }

  return fs.readFileSync(filePath, "utf8");
}

function shouldIgnore(filePath) {
  const normalized = normalizeFile(filePath);

  return (
    normalized.startsWith(".minigit/") ||
    normalized === ".minigit" ||
    normalized.startsWith("node_modules/") ||
    normalized === "node_modules" ||
    normalized.startsWith(".git/") ||
    normalized === ".git"
  );
}

function walkFiles(dir = ".") {
  const result = [];

  function walk(currentDir) {
    const items = fs.readdirSync(currentDir);

    for (const item of items) {
      const fullPath = path.join(currentDir, item);
      const normalized = normalizeFile(fullPath);

      if (shouldIgnore(normalized)) {
        continue;
      }

      const stat = fs.statSync(fullPath);

      if (stat.isDirectory()) {
        walk(fullPath);
      } else {
        result.push(normalizeFile(fullPath));
      }
    }
  }

  walk(dir);

  return result;
}

module.exports = {
  normalizeFile,
  readFileSafe,
  walkFiles,
  shouldIgnore,
};
