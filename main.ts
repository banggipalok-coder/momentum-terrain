// Momentum Is Terrain — make.fun dossier builder (Node 22).
// Copies the offline game and its screenshots to the output directory and
// writes dossier.json through the vendor kit's buildDossier helper.
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError } from "./vendor/makefun-game.ts";

const root = fileURLToPath(new URL(".", import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

try {
  mkdirSync(outputDir, { recursive: true });
  cpSync(join(root, "game"), join(outputDir, "game"), { recursive: true });
  if (existsSync(join(root, "screenshots"))) {
    cpSync(join(root, "screenshots"), join(outputDir, "screenshots"), {
      recursive: true,
    });
  }

  const dossier = buildDossier(outputDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
    game_path_max_bytes: 1000,
  });

  writeFileSync(join(outputDir, "dossier.json"), dossier);
  console.log("Momentum Is Terrain dossier written to", outputDir);
} catch (error) {
  if (error instanceof DossierError) {
    console.error("Dossier error:", error.message);
    process.exitCode = 1;
  } else {
    throw error;
  }
}
