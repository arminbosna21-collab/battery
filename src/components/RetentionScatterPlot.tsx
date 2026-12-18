import React from "react";
import {interpolate, spring, useCurrentFrame, useVideoConfig} from "remotion";

export const RetentionScatterPlot: React.FC<{
  points: number[];
  accent: string;
}> = ({points, accent}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const width = 840;
  const height = 120;
  const coords = points.map((value, index) => ({
    x: index * (width / Math.max(points.length - 1, 1)),
    y: height - (value / 100) * height
  }));
  const path = coords.map(({x, y}, index) => `${index === 0 ? "M" : "L"} ${x} ${y}`).join(" ");
  const reveal = spring({frame: frame - 8, fps, config: {damping: 20, stiffness: 58}});

  return (
    <div style={{background: "rgba(15,22,31,.88)", border: "1px solid rgba(255,255,255,.10)", borderRadius: 18, padding: "14px 20px 11px"}}>
      <div style={{alignItems: "center", display: "flex", justifyContent: "space-between", marginBottom: 9}}>
        <span style={{color: "#a7b3c2", fontFamily: "Arial, sans-serif", fontSize: 12, fontWeight: 800, letterSpacing: 1.8}}>
          RETENTION / VIEWERS STILL WATCHING
        </span>
        <span style={{color: accent, fontFamily: "Arial, sans-serif", fontSize: 12, fontWeight: 800}}>
          {points[points.length - 1]}% AT END
        </span>
      </div>
      <svg height={height} viewBox={`0 0 ${width} ${height}`} width="100%">
        {[0, 0.5, 1].map((fraction) => (
          <line
            key={fraction}
            stroke="rgba(255,255,255,.09)"
            strokeDasharray="3 7"
            x1={0}
            x2={width}
            y1={fraction * height}
            y2={fraction * height}
          />
        ))}
        <path
          d={path}
          fill="none"
          pathLength="1"
          stroke={accent}
          strokeDasharray="1"
          strokeDashoffset={1 - interpolate(reveal, [0, 1], [0, 1])}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="3"
        />
        {coords.map(({x, y}, index) => {
          const dot = spring({frame: frame - 10 - index * 3, fps, config: {damping: 13, stiffness: 150}});
          return (
            <circle
              key={index}
              cx={x}
              cy={y}
              fill={accent}
              opacity={interpolate(dot, [0, 1], [0, 1])}
              r={3.5 + dot * 2}
            />
          );
        })}
      </svg>
    </div>
  );
};
