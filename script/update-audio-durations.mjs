import {execFileSync} from "node:child_process";
import {readFileSync, writeFileSync} from "node:fs";
import {dirname, join, resolve} from "node:path";
import {fileURLToPath} from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const rootArg = args.indexOf("--root");
const root = rootArg === -1 ? resolve(scriptDir, "..") : resolve(args[rootArg + 1]);
const scenes = JSON.parse(readFileSync(join(root, "script/scenes.json"), "utf8")).scenes;
const fps = 30;
const audio = scenes.map((scene) => {
  const file = join(root, "public/audio", `${scene.id}.mp3`);
  const metadata = JSON.parse(execFileSync("ffprobe", [
    "-v", "error",
    "-show_entries", "format=duration",
    "-of", "json",
    file
  ], {encoding: "utf8"}));
  const durationSeconds = Number(metadata.format.duration);
  if (!Number.isFinite(durationSeconds) || durationSeconds <= 0) {
    throw new Error(`Could not measure a valid duration for ${file}`);
  }
  const frames = Math.ceil(durationSeconds * fps);
  const cues = scene.cues.map((word, index) => ({
    word,
    frame: Math.round((index / Math.max(scene.cues.length - 1, 1)) * (frames - 1))
  }));
  return {
    id: scene.id,
    file: `audio/${scene.id}.mp3`,
    durationSeconds,
    frames,
    cues
  };
});

writeFileSync(join(root, "audio-durations.json"), `${JSON.stringify({fps, scenes: audio}, null, 2)}\n`);
console.log(`Measured ${audio.length} audio tracks at ${fps} fps (${audio.reduce((sum, scene) => sum + scene.frames, 0)} frames total).`);
