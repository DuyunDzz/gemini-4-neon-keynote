import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { theme } from "../theme";
import {
  BgMesh,
  Entrance,
  GeminiStarMark,
  WordReveal,
} from "../components/MotionPrimitives";

export const Scene8Finale: React.FC = () => {
  const frame = useCurrentFrame();
  const fadeOut = interpolate(frame, [388, 418], [1, 0], {
    easing: theme.ease.in,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <BgMesh intensity={1.2} />
      <AbsoluteFill
        style={{
          opacity: fadeOut,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "90px 120px",
          gap: 34,
        }}
      >
        <GeminiStarMark size={196} delay={8} showRings />

        <WordReveal
          text="Gemini 4 Neon"
          highlightWord="Neon"
          delay={26}
          stagger={7}
          fontSize={128}
        />

        <Entrance delay={56} offsetY={24}>
          <div
            style={{
              fontFamily: theme.fonts.display,
              fontWeight: 600,
              fontSize: 38,
              letterSpacing: "0.04em",
              color: theme.colors.textMuted,
            }}
          >
            Create. Reason. Ship.
          </div>
        </Entrance>

        <Entrance delay={78} offsetY={16}>
          <div
            style={{
              marginTop: 28,
              fontFamily: theme.fonts.mono,
              fontSize: 20,
              letterSpacing: "0.14em",
              color: theme.colors.textDim,
              textTransform: "uppercase",
            }}
          >
            gemini.google.com · 60fps Studio Keynote
          </div>
        </Entrance>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
