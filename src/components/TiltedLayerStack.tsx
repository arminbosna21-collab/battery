import React from "react";
import {interpolate, useCurrentFrame} from "remotion";
import type {Layer} from "../types";

const colors = {
  mint: "#9affc2",
  amber: "#ffc46b",
  blue: "#82c5ff"
};

export const TiltedLayerStack: React.FC<{
  layers: Layer[];
  accent: keyof typeof colors;
}> = ({layers, accent}) => {
  const frame = useCurrentFrame();
  const tint = colors[accent];
  const float = Math.sin(frame / 24) * 5;

  return (
    <div style={{height: 444, perspective: 1300, position: "relative", width: "100%"}}>
      {layers.map((layer, index) => {
        const depth = layers.length - index - 1;
        const blur = depth === 0 ? 0 : depth * 0.35;
        const settle = interpolate(frame, [0, 24 + index * 5], [28 + index * 12, 0], {
          extrapolateRight: "clamp"
        });
        return (
          <div
            key={layer.label}
            style={{
              alignItems: "center",
              backdropFilter: `blur(${blur}px)`,
              background: "linear-gradient(112deg, rgba(28,39,51,.98), rgba(15,22,31,.96))",
              border: `1px solid ${index === 0 ? `${tint}75` : "rgba(255,255,255,.10)"}`,
              borderRadius: 22,
              boxShadow: `0 28px 54px rgba(0,0,0,${0.27 - index * 0.035}), inset 0 1px rgba(255,255,255,.07)`,
              display: "flex",
              height: 126,
              justifyContent: "space-between",
              left: 18 + index * 10,
              opacity: 1 - index * 0.13,
              padding: "0 30px",
              position: "absolute",
              right: 12 + index * 10,
              top: 20 + index * 114 + settle + float * (index + 1) / 3,
              transform: `rotateX(8deg) rotateY(-7deg) translateZ(${-index * 22}px)`,
              transformOrigin: "center center",
              zIndex: layers.length - index,
              fontFamily: "Arial, sans-serif"
            }}
          >
            <div style={{display: "flex", flexDirection: "column", gap: 10}}>
              <span style={{color: "#91a0b1", fontSize: 17, fontWeight: 700, letterSpacing: 2.4}}>
                {layer.label}
              </span>
              <span style={{color: "#d1d9e2", fontSize: 19}}>{layer.detail}</span>
            </div>
            <div style={{alignItems: "flex-end", display: "flex", flexDirection: "column", gap: 9}}>
              <span style={{color: "#f5f8fc", fontSize: 38, fontWeight: 750, letterSpacing: -1}}>
                {layer.value}
              </span>
              <span
                style={{
                  border: `1px solid ${tint}65`,
                  borderRadius: 20,
                  color: tint,
                  fontSize: 12,
                  fontWeight: 800,
                  letterSpacing: 1.8,
                  padding: "5px 10px"
                }}
              >
                {layer.status}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};
