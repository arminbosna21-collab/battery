# Battery Health Motion

A 9:16 Remotion 4.0 motion-design system for crisp UI/timeline breakdown videos. The included composition explains battery health using tilted diagnostic layers, a synced waveform HUD, spring-driven stats, and an optional retention curve.

## Requirements

- Node.js 20+
- `ffmpeg` and `ffprobe`
- `edge-tts` for neural narration, or `espeak-ng` for local fallback narration

## Run

```sh
npm install
npm run audio
npm run typecheck
npm run render
```

The MP4 is written to `out/battery-health-motion.mp4`. Edit `script/scenes.json` to reuse the system with other scripts and metrics. The project keeps generated narration and duration metadata in `public/audio/` and `audio-durations.json`.

If Chrome is installed at a non-standard path, set `REMOTION_BROWSER_EXECUTABLE` before rendering. If no browser is found, Remotion downloads its managed headless browser.
