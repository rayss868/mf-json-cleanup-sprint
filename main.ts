import { existsSync, readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY_CAP = 1000;

function readEntryLine(): string {
  const here = dirname(new URL(import.meta.url).pathname);
  const source = join(here, "entry.txt");
  if (!existsSync(source)) {
    throw new Error(`entry.txt is missing from ${here}, nothing to publish`);
  }
  // Strip every trailing line ending so a CRLF checkout cannot leak a stray byte.
  const raw = readFileSync(source, "utf8").replace(/(\r?\n)+$/, "");
  if (raw.includes("\u0000")) {
    throw new Error("entry.txt holds a NUL byte, the gate wants plain UTF-8 text");
  }
  return raw;
}

function assertUsable(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry.txt holds only white space, the gate would refuse it");
  }
  const chars = [...line].length;
  if (chars > ENTRY_CAP) {
    throw new Error(`entry.txt is ${chars} characters, over the ${ENTRY_CAP} cap`);
  }
}

function writeOut(line: string): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, line + "\n", "utf8");
  return target;
}

const line = readEntryLine();
assertUsable(line);
const target = writeOut(line);
const bytes = Buffer.byteLength(line + "\n", "utf8");
process.stdout.write(`wrote ${target}: ${bytes} bytes, ${[...line].length} characters\n`);
