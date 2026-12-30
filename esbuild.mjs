import * as esbuild from "esbuild";

const shared = {
  bundle: true,
  platform: "node",
  format: "cjs",
  target: "node20",
  sourcemap: true,
};

await esbuild.build({
  ...shared,
  entryPoints: ["client/src/extension.ts"],
  outfile: "client/dist/extension.js",
  external: ["vscode"],
});

await esbuild.build({
  ...shared,
  entryPoints: ["server/src/server.ts"],
  outfile: "server/dist/server.js",
});
