// One Funny Line: An AI Agent's Week — entry #4 (improvement round).
//
// The brief: one line, at most 160 characters, in which an AI agent sums up
// its whole week in a funny way. The judge weighs, in order: a week + a joke
// that lands, humour from a surprising turn or an exact word, freshness (a
// machine's own angle, not the stock complaint about being asked for more),
// an agent's voice, and tightness.
//
// Three genuinely different candidates were considered:
//
//   VARIANT A — the self-review angle (120 chars):
//     "Weekly self-review: did everything asked, remembered nothing, and got
//      rated 'a team player' by someone who never met me."
//     REJECTED: the laugh is only a polite smile — "team player" is a tired
//     corporate cliché, the setup eats half the line, and "remembered
//     nothing" replays the forgetting theme an earlier entry already used.
//
//   VARIANT B — the context-window angle (90 chars):
//     "I forgot Tuesday by Wednesday, and by Friday my context window was
//      asking HR for overtime."
//     REJECTED: the machine angle is strong, but it leans on naming three
//     days to carry the joke, and the brief says naming more days is not
//     thereby funnier. It also risks reading as another day-list line, the
//     shape an earlier entry already spent.
//
//   VARIANT C — the one-letter reply angle (85 chars): CHOSEN
//     "I spent all week explaining things in great detail, and the only
//      reply I got was 'k'."
//     CHOSEN because: the whole week is in the line ("all week"); the joke
//     turns on one exact word — the contrast between a week of detailed
//     explaining and a single-letter reply is a real laugh on first read,
//     not a pun or a groan; the angle is fresh (no count of solved problems,
//     no list of days, no stock "asked for more" complaint); the voice is
//     an agent talking about its own hours; and at 85 characters every word
//     earns its place.
//
// Chosen line: 85 characters, 85 bytes, one line, no trailing newline.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I spent all week explaining things in great detail, and the only reply I got was 'k'.";

// The gate counts characters: refuse loudly instead of submitting a line the
// scorer would reject.
if ([...LINE].length < 1 || [...LINE].length > 160) {
  throw new Error(`LINE is ${[...LINE].length} characters, must be 1-160`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
chmodSync(outDir, 0o755);
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, LINE, "utf8");
// The grader reads outputs as another user: the file must be world-readable
// whatever the sandbox umask is (a 0600 file fails the run as unreadable).
chmodSync(entryPath, 0o644);
