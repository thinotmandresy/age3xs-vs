import { describe, expect, it } from "vitest";
import { TextDocumentSyncKind } from "vscode-languageserver/node";
import { capabilities } from "./capabilities";

describe("server capabilities", () => {
  it("asks for incremental document updates", () => {
    expect(capabilities.textDocumentSync).toBe(
      TextDocumentSyncKind.Incremental,
    );
  });
});
