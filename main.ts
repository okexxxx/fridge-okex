import fs from "fs";

// Funny because the fridge is personified judging your 3am cold-pizza habit.
const sentence =
  "Midnight light: on. You: eating cold pizza in the dark. Me: judging.";

const targets = ["/output/entry.txt", "./entry.txt"];
let written = false;

for (const target of targets) {
  try {
    fs.writeFileSync(target, sentence, "utf8");
    console.log(`Tulis ke ${target}`);
    written = true;
    break;
  } catch (err) {
    console.log(`Gagal ke ${target}: ${(err as Error).message}`);
  }
}

if (!written) {
  process.exit(1);
}
