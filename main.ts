// One Line, No Mercy: Roast Your Wi-Fi — allowance: 180 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const roast =
  "My Wi-Fi has five bars of confidence and dial-up follow-through — it drops the call, the download, and somehow my self-esteem, all before buffering a single cat video.";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), roast, "utf8");
