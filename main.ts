import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entryText =
  "I stopped between 7 and 8 because the man from 9 hit Close 41 times this month to leave people behind, so today I am keeping him with everyone he ditched.";

function validateEntry(value: unknown): string {
  if (typeof value !== "string") {
    throw new TypeError("The entry must be a string.");
  }

  if (value.length < 1 || value.length > 160) {
    throw new RangeError(
      `The entry must be 1-160 characters long; received ${value.length}.`,
    );
  }

  if (value.includes("\n") || value.includes("\r")) {
    throw new Error("The entry must be a single line.");
  }

  return value;
}

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const validatedEntry = validateEntry(entryText);

mkdirSync(outputDirectory, { recursive: true });
writeFileSync(
  join(outputDirectory, "entry.txt"),
  `${validatedEntry}\n`,
  "utf8",
);
