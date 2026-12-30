import {
  TextDocumentSyncKind,
  type ServerCapabilities,
} from "vscode-languageserver/node";

export const capabilities: ServerCapabilities = {
  textDocumentSync: TextDocumentSyncKind.Incremental,
};
