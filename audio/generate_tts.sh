#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
AUDIO_DIR="$ROOT/public/audio"
SCENES="$ROOT/script/scenes.json"
TMP_DIR="$AUDIO_DIR/.tmp"
mkdir -p "$AUDIO_DIR" "$TMP_DIR"

if ! command -v ffmpeg >/dev/null 2>&1 || ! command -v ffprobe >/dev/null 2>&1; then
  echo "ffmpeg and ffprobe are required to generate and measure audio." >&2
  exit 1
fi

if command -v edge-tts >/dev/null 2>&1; then
  ENGINE="edge"
elif command -v espeak-ng >/dev/null 2>&1; then
  ENGINE="espeak"
else
  echo "Install edge-tts or espeak-ng to generate narration." >&2
  exit 1
fi

node - "$SCENES" "$AUDIO_DIR" "$TMP_DIR" "$ENGINE" <<'NODE'
const fs = require("node:fs");
const { spawnSync } = require("node:child_process");
const path = require("node:path");

const [scenesPath, audioDir, tmpDir, engine] = process.argv.slice(2);
const {scenes} = JSON.parse(fs.readFileSync(scenesPath, "utf8"));
const run = (command, args) => {
  const result = spawnSync(command, args, {stdio: "inherit"});
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`${command} exited with ${result.status}`);
};

for (const [index, scene] of scenes.entries()) {
  const output = path.join(audioDir, `${scene.id}.mp3`);
  const temporary = path.join(tmpDir, `${scene.id}.wav`);
  if (engine === "edge") {
    run("edge-tts", ["--voice", "en-US-AriaNeural", "--rate", "+4%", "--text", scene.narration, "--write-media", output]);
  } else {
    run("espeak-ng", ["-v", "en-us", "-s", "158", "-w", temporary, scene.narration]);
    run("ffmpeg", ["-y", "-loglevel", "error", "-i", temporary, "-codec:a", "libmp3lame", "-q:a", "4", output]);
    fs.rmSync(temporary, {force: true});
  }
  console.log(`Generated ${index + 1}/${scenes.length}: ${output}`);
}

run("node", [path.join(path.dirname(scenesPath), "update-audio-durations.mjs"), "--root", path.dirname(path.dirname(scenesPath))]);
NODE

rmdir "$TMP_DIR" 2>/dev/null || true
