import React from "react";
import {Audio, interpolate, staticFile, useCurrentFrame} from "remotion";
import type {AudioSceneDuration, SceneScript} from "../types";
import {RetentionScatterPlot} from "./RetentionScatterPlot";
import {StatPunchCounter} from "./StatPunchCounter";
import {TiltedLayerStack} from "./TiltedLayerStack";
import {WaveformTimelineHud} from "./WaveformTimelineHud";

const accents = {
  mint: "#8df5b8",
  amber: "#ffc46b",
  blue: "#82c5ff"
};

export const BatteryScene: React.FC<{
  scene: SceneScript;
  audio: AudioSceneDuration;
  sceneIndex: number;
  sceneCount: number;
}> = ({scene, audio, sceneIndex, sceneCount}) => {
  const frame = useCurrentFrame();
  const accent = accents[scene.accent];
  const opacity = interpolate(frame, [0, 15, audio.frames - 16, audio.frames - 1], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });

  return (
    <div
      style={{
        background:
          "radial-gradient(ellipse at 82% 17%, rgba(56,83,98,.24), transparent 30%), radial-gradient(ellipse at 16% 73%, rgba(28,78,73,.14), transparent 34%), #090e14",
        color: "#f5f7fa",
        height: "100%",
        overflow: "hidden",
        position: "relative",
        width: "100%"
      }}
    >
      <div
        style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,.018) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.018) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          inset: 0,
          opacity: 0.6,
          position: "absolute"
        }}
      />
      <div
        style={{
          boxSizing: "border-box",
          height: "100%",
          opacity,
          padding: "205px 120px 350px 72px",
          position: "relative",
          width: "100%"
        }}
      >
        <div style={{alignItems: "center", display: "flex", justifyContent: "space-between"}}>
          <div style={{alignItems: "center", display: "flex", gap: 12}}>
            <div style={{background: accent, borderRadius: 4, boxShadow: `0 0 20px ${accent}90`, height: 12, width: 12}} />
            <div style={{color: "#b9c3cf", fontFamily: "Arial, sans-serif", fontSize: 14, fontWeight: 800, letterSpacing: 2.6}}>
              FIELD NOTES <span style={{color: "#546272"}}>/</span> 04
            </div>
          </div>
          <div style={{color: "#768596", fontFamily: "Arial, sans-serif", fontSize: 13, fontWeight: 700, letterSpacing: 2}}>
            {String(sceneIndex + 1).padStart(2, "0")} / {String(sceneCount).padStart(2, "0")}
          </div>
        </div>

        <div style={{marginTop: 74}}>
          <div style={{color: accent, fontFamily: "Arial, sans-serif", fontSize: 15, fontWeight: 800, letterSpacing: 3}}>
            {scene.eyebrow}
          </div>
          <h1
            style={{
              fontFamily: "Arial, sans-serif",
              fontSize: 58,
              fontWeight: 750,
              letterSpacing: -2.7,
              lineHeight: 1.08,
              margin: "15px 0 13px",
              maxWidth: 850
            }}
          >
            {scene.title}
          </h1>
          <p style={{color: "#a6b1bf", fontFamily: "Arial, sans-serif", fontSize: 21, lineHeight: 1.42, margin: 0, maxWidth: 840}}>
            {scene.subtitle}
          </p>
        </div>

        <div style={{marginTop: 28}}>
          <TiltedLayerStack accent={scene.accent} layers={scene.layers} />
        </div>

        <div style={{marginTop: scene.retention ? 4 : -20}}>
          <StatPunchCounter accent={accent} stats={scene.stats} />
        </div>

        {scene.retention && scene.retentionPoints && (
          <div style={{marginTop: 15}}>
            <RetentionScatterPlot accent={accent} points={scene.retentionPoints} />
          </div>
        )}

        <div style={{bottom: 350, left: 72, position: "absolute", right: 120}}>
          <WaveformTimelineHud accent={accent} cues={audio.cues} durationInFrames={audio.frames} />
        </div>
      </div>
      <Audio src={staticFile(audio.file)} />
    </div>
  );
};
