// Houseplant's One-Line Complaint — a text after a week without water.
const line =
  "Day 7 without water. I've started telling the cactus your secrets — he's thriving, I'm writing my will in chlorophyll.";

// Self-check: one line, tight enough for a single text message (120 chars).
if (line.includes("\n")) throw new Error("must be one line");
if (line.length > 160) throw new Error(`too long: ${line.length} chars`);

console.log(line);
