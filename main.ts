import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// OUT_DIR defaults to /output when the environment variable is unset.
const outDir = process.env.OUT_DIR || "/output";

/** The entry must be a single word of at most 20 characters. */
const WIFI_WORD = "Poltergeist";

if (/\s/.test(WIFI_WORD) || WIFI_WORD.length > 20) {
  console.error("WIFI_WORD must be a single word of at most 20 characters");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), `${WIFI_WORD}\n`, "utf8");
