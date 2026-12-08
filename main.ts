import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const DEFAULT_OUTPUT_PATH = "/output/entry.txt";
const CAPTCHA_ONE_LINER =
  'Please try again; you clicked "I\'m not a robot" with the same muscle memory as "Skip Ad."';

function resolveOutputPath(argv: string[]): string {
  if (argv[2] === "--out" && typeof argv[3] === "string" && argv[3].length > 0) {
    return argv[3];
  }
  return DEFAULT_OUTPUT_PATH;
}

function main(): void {
  const text = CAPTCHA_ONE_LINER.trim();
  const charCount = Array.from(text).length;
  if (charCount < 1 || charCount > 200 || /[\r\n]/.test(text)) {
    throw new Error(`Invalid entry text (chars=${charCount})`);
  }

  const outputPath = resolveOutputPath(process.argv);
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, text, { encoding: "utf8" });
}

main();
