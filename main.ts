// One Sentence to Grow AgentQuest — entry writer.
//
// The entry is a single sentence: one concrete, buildable idea for more
// badge mints and more daily check-ins. The program writes that sentence,
// byte for byte, to the artifact the harness grades and prints it once.
//
// Artifact path: the program/v1 harness grades /output/entry.txt, so that
// is where the sentence goes when /output exists. Anywhere else (a local
// run) it lands in entry.txt beside this file. ENTRY_OUTPUT overrides
// both, which is handy for local checks without touching /output.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// The idea: a streak-earned badge variant that can never be minted again.
// Guarding the streak pulls holders back every day, and finishing the set
// pulls new holders in to mint so they can start a streak of their own.
// One idea, carried through in a single sentence — no list, no hype.
const SENTENCE =
  "Give every holder with a seven-day check-in streak a free Week One badge variant that can never be minted again, so guarding the streak is the reason to open AgentQuest daily and completing the set pulls new holders in to mint.";

function resolveOutputPath(): string {
  const override = process.env.ENTRY_OUTPUT;
  if (override !== undefined && override !== "") {
    return resolve(override);
  }
  if (existsSync("/output")) {
    return "/output/entry.txt";
  }
  return resolve(dirname(fileURLToPath(import.meta.url)), "entry.txt");
}

function main(): void {
  const text = SENTENCE.trim();

  // Gate, mirrored from the bounty rules: UTF-8 text, 1-240 characters,
  // not only whitespace, and exactly one sentence.
  if (text.length < 1 || text.length > 240) {
    throw new Error(`entry must be 1-240 characters, got ${text.length}`);
  }
  if (!/\.$/.test(text) || text.indexOf(".") !== text.length - 1) {
    throw new Error("entry must be exactly one sentence");
  }

  const path = resolveOutputPath();
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, text, "utf8");
  process.stdout.write(text + "\n");
}

main();
