import * as path from "node:path";
import type { ExtensionContext } from "vscode";
import {
  LanguageClient,
  TransportKind,
  type ServerOptions,
} from "vscode-languageclient/node";

let client: LanguageClient | undefined;

export async function activate(context: ExtensionContext) {
  const serverModule = context.asAbsolutePath(
    path.join("server", "dist", "server.js"),
  );

  const serverOptions: ServerOptions = {
    module: serverModule,
    transport: TransportKind.ipc,
  };

  client = new LanguageClient("age3xs", "AoE3 XS", serverOptions, {
    documentSelector: [{ language: "age3xs" }],
  });

  await client.start();
}

export function deactivate() {
  return client?.stop();
}
