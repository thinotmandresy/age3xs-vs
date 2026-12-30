const path = require("node:path");
const { runTests } = require("@vscode/test-electron");

runTests({
  extensionDevelopmentPath: path.join(__dirname, ".."),
  extensionTestsPath: path.join(__dirname, "suite.cjs"),
  launchArgs: ["--disable-extensions"],
}).catch((error) => {
  console.error(error);
  process.exit(1);
});
