import React from "react";
import {interpolate, useCurrentFrame, useVideoConfig} from "remotion";
import type {TimelineCue} from "../types";

const BAR_COUNT = 58;

const formatTime = (seconds: number) => {
  const minutes = Math.floor(seconds / 60).toString().padStart(2, "0");
  const remainder = (seconds % 60).toFixed(1).padStart(4, "0");
  return `${minutes}:${remainder}`;
};

export const WaveformTimelineHud: React.FC<{
  durationInFrames: number;
  cues: TimelineCue[];
  accent: string;
}> = ({durationInFrames, cues, accent}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const progress = interpolate(frame, [0, Math.max(durationInFrames - 1, 1)], [0, 1], {
    extrapolateRight: "clamp"
  });
  const currentCue = cues.reduce<TimelineCue | undefined>(
    (active, cue) => cue.frame <= frame ? cue : active,
    undefined
  );

  return (
    <div
      style={{
        background: "rgba(15,22,31,.88)",
        border: "1px solid rgba(255,255,255,.10)",
        borderRadius: 20,
        boxShadow: "0 18px 48px rgba(0,0,0,.24)",
        fontFamily: "Arial, sans-serif",
        padding: "17px 20px 16px"
      }}
    >
      <div style={{alignItems: "center", display: "flex", justifyContent: "space-between", marginBottom: 15}}>
        <div style={{color: "#8998aa", fontSize: 13, fontWeight: 800, letterSpacing: 2}}>
          VOICE TRACK / {currentCue ? currentCue.word.toUpperCase() : "SYNC"}
        </div>
        <div style={{color: "#dce4ec", fontSize: 14, fontVariantNumeric: "tabular-nums"}}>
          {formatTime(frame / fps)} <span style={{color: "#667587"}}>/ {formatTime(durationInFrames / fps)}</span>
        </div>
      </div>
      <div style={{height: 58, position: "relative"}}>
        <div style={{alignItems: "center", bottom: 0, display: "flex", gap: 4, height: "100%", left: 0, position: "absolute", right: 0, top: 0}}>
          {Array.from({length: BAR_COUNT}, (_, index) => {
            const wave = Math.abs(Math.sin(index * 0.67) * Math.cos(index * 0.19));
            const pulse = 0.68 + Math.sin(frame * 0.16 + index * 0.39) * 0.22;
            const height = 8 + wave * 42 * pulse;
            const beforePlayhead = index / (BAR_COUNT - 1) <= progress;
            return (
              <div
                key={index}
                style={{
                  background: beforePlayhead ? accent : "rgba(163,180,197,.25)",
                  borderRadius: 5,
                  height,
                  opacity: beforePlayhead ? 0.92 : 0.75,
                  width: "100%"
                }}
              />
            );
          })}
        </div>
        {cues.map((cue) => {
          const cueProgress = cue.frame / Math.max(durationInFrames - 1, 1);
          return (
            <div
              key={`${cue.word}-${cue.frame}`}
              style={{
                background: cue.frame <= frame ? accent : "rgba(202,214,226,.7)",
                borderRadius: "50%",
                height: 7,
                left: `${cueProgress * 100}%`,
                position: "absolute",
                top: -3,
                transform: "translateX(-50%)",
                width: 7
              }}
            />
          );
        })}
        <div
          style={{
            background: "#f5f8fc",
            boxShadow: `0 0 14px ${accent}`,
            height: 64,
            left: `${progress * 100}%`,
            position: "absolute",
            top: -3,
            transform: "translateX(-50%)",
            width: 2
          }}
        />
      </div>
      <div style={{color: "#718095", display: "flex", fontSize: 11, justifyContent: "space-between", letterSpacing: 1.1, marginTop: 11}}>
        <span>00:00</span>
        <span>FRAME {frame.toString().padStart(3, "0")}</span>
        <span>{formatTime(durationInFrames / fps)}</span>
      </div>
    </div>
  );
};
