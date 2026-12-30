import {
  createConnection,
  ProposedFeatures,
  TextDocuments,
} from "vscode-languageserver/node";
import { TextDocument } from "vscode-languageserver-textdocument";
import { capabilities } from "./capabilities";

const connection = createConnection(ProposedFeatures.all);
const documents = new TextDocuments(TextDocument);

connection.onInitialize(() => ({ capabilities }));

connection.onInitialized(() => {
  connection.console.log("XS language server started.");
});

documents.listen(connection);
connection.listen();
