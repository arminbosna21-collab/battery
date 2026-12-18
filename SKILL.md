# Battery Health Motion System

## Project shape

- `script/scenes.json` is the editable source of scene copy, metrics, and chart data.
- `audio/generate_tts.sh` creates one narration track per scene. It prefers Edge TTS and uses local `espeak-ng` when Edge TTS is not installed.
- `audio-durations.json` is generated from the actual audio files by `script/update-audio-durations.mjs`. Durations are rounded upward to full 30 fps frames.
- `src/components/` contains reusable scene visuals; `src/Root.tsx` maps scene data and measured durations into Remotion sequences.

## Workflow

1. Edit `script/scenes.json`.
2. Run `npm run audio` to synthesize and measure narration.
3. Run `npm run typecheck`.
4. Run `npm run render` to write `out/battery-health-motion.mp4`.

The composition is 1080 x 1920 at 30 fps. Keep all essential content within the safe canvas bounds: x >= 0 and x <= 960, y >= 180 and y <= 1580. Current layout reserves 120 px on the right, at least 180 px above, and at least 340 px below.

The narration generator requires `edge-tts` or `espeak-ng`, plus `ffmpeg`/`ffprobe`. Install those tools outside npm if they are not already present.
