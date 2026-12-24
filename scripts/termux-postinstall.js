import { spawnSync } from "child_process";
import path from "path";
import { fileURLToPath } from "url";

const isTermux =
  process.platform === "android" ||
  process.env.PREFIX?.startsWith("/data/data/com.termux/");

if (!isTermux) {
  console.log("Skipping Termux-only postinstall outside Termux.");
  process.exit(0);
}

const scriptPath = fileURLToPath(
  new URL("./termux-postinstall.sh", import.meta.url),
);
const bashPath = process.env.PREFIX
  ? path.join(process.env.PREFIX, "bin", "bash")
  : "bash";
const result = spawnSync(bashPath, [scriptPath], { stdio: "inherit" });

if (result.error) {
  console.error(`Failed to run Termux postinstall: ${result.error.message}`);
  process.exit(1);
}

if (result.status !== 0) {
  process.exit(result.status ?? 1);
}
