import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "LateExcuse turns your 9:47 a.m. panic into a believable reason in three seconds. " +
  "Pick your boss, your commute, and how late you are, and it hands you one line that sounds true — " +
  "like \u201CMy elevator held a fire drill for one man, and it chose me.\u201D " +
  "Save your favorites, set the tone from polite to shameless, and paste it straight into Slack before anyone notices. " +
  "Download LateExcuse and never arrive speechless again.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
