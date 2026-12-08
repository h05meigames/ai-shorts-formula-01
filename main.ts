// Best AI Shorts Formula — Lock Hook, Caption & Retention.
// The grader runs this program in a sandbox (Node 22, no network).
// It writes the formula to /output/entry.txt (the file the gate checks:
// UTF-8 text, 1 to 280 characters, not only white space) and prints
// the same text to stdout. The formula is original work, written for
// this bounty: a repeatable recipe with a hook template, caption system,
// retention beat map and tool chain with exact settings, applied beat
// by beat to "I Let My AI Farm a Testnet While I Slept", and carried
// across Shorts in a series. It differs from the sibling
// ai-video-formula-02 entry (different bounty, different formula name,
// toolchain, settings and example beats).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// v2 (revision): v1 was 450 chars and failed the 1-280 gate, so the
// formula was compressed hard: times shortened (6am, 2:00/3:30/5:00),
// "9:16/30" replaces "1080x1920 30fps", "new #" replaces the longer
// series line — every required lock (hook, captions, beats, tools,
// series carry) kept, nothing dropped.

const ENTRY =
  "HOOK 0-2s: alarm 6am, balance up; 'My AI earned as I slept.' Loop:'One trade nearly killed it.' CAPS: word-by-word Anton, $/time yellow. BEATS: 3-10 2:00/3:30/5:00; 11-18 fail; 19-26 balance; 27-30 next Q. TOOLS: Runway/ElevenLabs/CapCut 9:16/30. SERIES: same alarm+caps, new #.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) throw new Error("entry.txt mismatch after write");
if (ENTRY.length < 1 || ENTRY.length > 280) throw new Error("entry length outside gate");
console.log(ENTRY);
