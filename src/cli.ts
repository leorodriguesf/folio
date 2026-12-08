export interface CliOutput {
  write(text: string): void;
}

/**
 * Smoke-test entry point: proves the toolchain runs end to end.
 * Output is injected so tests don't need to capture process.stdout.
 *
 * @example
 * runCli({ output: { write: (text) => process.stdout.write(text) } });
 */
export function runCli({ output }: { output: CliOutput }): number {
  output.write("folio: ok\n");
  return 0;
}
