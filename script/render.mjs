import {existsSync} from "node:fs";
import {spawnSync} from "node:child_process";

const candidates = [
  process.env.REMOTION_BROWSER_EXECUTABLE,
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "C:/Program Files/Google/Chrome/Application/chrome.exe"
].filter(Boolean);
const browser = candidates.find((candidate) => existsSync(candidate));
const args = [
  "render",
  "src/index.ts",
  "BatteryHealthMotion",
  "out/battery-health-motion.mp4"
];

if (browser) {
  args.push("--browser-executable", browser);
}

const result = spawnSync("remotion", args, {stdio: "inherit"});
if (result.error) {
  throw result.error;
}
if (result.status !== 0) {
  process.exit(result.status ?? 1);
}
