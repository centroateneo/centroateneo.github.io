// Arranca el servidor estático de out/ desde cualquier carpeta (vista previa local).
import { spawn } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
spawn(process.execPath, [join(raiz, "node_modules/tsx/dist/cli.mjs"), "scripts/serve-out.ts", "4173"], {
  cwd: raiz,
  stdio: "inherit",
});
