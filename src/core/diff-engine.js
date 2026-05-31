function createLineDiff(oldText, newText) {
  const oldLines = oldText.split("\n");
  const newLines = newText.split("\n");

  const max = Math.max(oldLines.length, newLines.length);
  const output = [];

  for (let i = 0; i < max; i++) {
    const oldLine = oldLines[i];
    const newLine = newLines[i];

    if (oldLine === newLine) {
      if (oldLine !== undefined) {
        output.push(`  ${oldLine}`);
      }

      continue;
    }

    if (oldLine !== undefined) {
      output.push(`- ${oldLine}`);
    }

    if (newLine !== undefined) {
      output.push(`+ ${newLine}`);
    }
  }

  return output.join("\n");
}

module.exports = {
  createLineDiff,
};
