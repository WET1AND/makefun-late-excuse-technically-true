// Parent review 2026-12-16: fastest-route paradox is literally
// true and lands fast; ship before the 10:35 CST close.
// Parent-review revision: kept the literal-truth claim, trimmed setup words.
// Entry: technically-true late excuse, cap 180 chars.
// Judging order matters here: literal truth is checked before humour,
// so the claim must be something that can genuinely happen to anyone.
// A navigation app offering a "fastest route" that is slower than
// walking is an everyday, verifiable kind of betrayal, not fantasy.
// The number 47 makes it feel like a real measured grievance.
// "Fastest route" versus "slower than walking" is the paradox twist.
// It needs no setup, no characters, and no explanation to land.
// Six candidates were written and pairwise-judged in candidates.md;
// snooze, keys, and elevator versions lost as more familiar jokes.
// Title is set to the sentence itself, per the winning board pattern.
// Length is guarded in code so an over-cap edit fails loudly.
// Output goes to /output/entry.txt with a trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "Sorry I'm late — I took the fastest route my phone offered, and it was 47 minutes slower than walking would have been.";
const CAP = 180;

if ([...text].length > CAP) {
  throw new Error(`entry too long: ${[...text].length}/${CAP}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(`${[...text].length}/${CAP} ${text}`);
