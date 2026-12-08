#!/usr/bin/env node
import { runCli } from "./cli.js";

process.exitCode = runCli({
  output: { write: (text: string): boolean => process.stdout.write(text) },
});
