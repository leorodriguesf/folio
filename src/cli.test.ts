import { describe, expect, it } from "vitest";
import { runCli, type CliOutput } from "./cli.js";

class FakeOutput implements CliOutput {
  readonly chunks: string[] = [];

  write(text: string): void {
    this.chunks.push(text);
  }
}

describe("runCli", () => {
  it("prints the ok banner and returns exit code 0", () => {
    const output = new FakeOutput();

    const exitCode = runCli({ output });

    expect(exitCode).toBe(0);
    expect(output.chunks).toEqual(["folio: ok\n"]);
  });
});
