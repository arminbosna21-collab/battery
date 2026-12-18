import React from "react";
import {interpolate, spring, useCurrentFrame, useVideoConfig} from "remotion";
import type {Stat} from "../types";

export const StatPunchCounter: React.FC<{
  stats: Stat[];
  accent: string;
}> = ({stats, accent}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  return (
    <div style={{display: "flex", gap: 14, width: "100%"}}>
      {stats.map((stat, index) => {
        const progress = spring({
          frame: frame - index * 7,
          fps,
          config: {damping: 12, mass: 0.64, stiffness: 145}
        });
        const count = Math.round(stat.value * interpolate(progress, [0, 1], [0, 1]));
        return (
          <div
            key={stat.label}
            style={{
              background: "linear-gradient(130deg, rgba(24,34,46,.98), rgba(15,22,31,.95))",
              border: "1px solid rgba(255,255,255,.09)",
              borderRadius: 18,
              flex: 1,
              minHeight: 140,
              opacity: interpolate(progress, [0, 0.2, 1], [0, 0.65, 1]),
              padding: "19px 21px",
              transform: `translateY(${interpolate(progress, [0, 1], [23, 0])}px) scale(${0.9 + progress * 0.1})`
            }}
          >
            <div style={{color: "#94a3b4", fontFamily: "Arial, sans-serif", fontSize: 12, fontWeight: 800, letterSpacing: 1.8}}>
              {stat.label}
            </div>
            <div style={{color: "#f7f9fb", fontFamily: "Arial, sans-serif", fontSize: 38, fontWeight: 800, letterSpacing: -1, marginTop: 7}}>
              {count}{stat.suffix}
            </div>
            <div style={{color: accent, fontFamily: "Arial, sans-serif", fontSize: 14, fontWeight: 700, marginTop: 3}}>
              {stat.delta}
            </div>
          </div>
        );
      })}
    </div>
  );
};
