const { setTimeout } = require("node:timers/promises");
const assert = require("node:assert");
const path = require("node:path");
const vscode = require("vscode");

exports.run = async function () {
  const file = path.join(__dirname, "..", "samples", "foo.xs");
  const document = await vscode.workspace.openTextDocument(file);
  await vscode.window.showTextDocument(document);
  assert.strictEqual(document.languageId, "age3xs");

  const extension = vscode.extensions.getExtension("thinotmandresy.age3xs-vs");
  assert.ok(extension, "Extension not found");

  // Wait up to 10 seconds for activation
  for (let i = 0; i < 100 && !extension.isActive; i++) {
    await setTimeout(100);
  }
  assert.ok(extension.isActive, "Extension did not activate");
};
