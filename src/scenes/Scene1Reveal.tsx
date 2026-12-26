import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { theme } from "../theme";
import {
  BgMesh,
  Entrance,
  Eyebrow,
  GeminiStarMark,
  SceneExitWrapper,
  WordReveal,
} from "../components/MotionPrimitives";

export const Scene1Reveal: React.FC = () => {
  const frame = useCurrentFrame();
  const cameraScale = interpolate(frame, [0, 360], [1.04, 1.0], {
    easing: theme.ease.inOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const lineW = interpolate(frame, [52, 92], [0, 260], {
    easing: theme.ease.out,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <BgMesh intensity={1.15} />
      <SceneExitWrapper>
        <AbsoluteFill
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "90px 120px",
            gap: 32,
            transform: `scale(${cameraScale})`,
          }}
        >
          <GeminiStarMark size={168} delay={4} showRings />

          <Eyebrow text="Google DeepMind · Web Architecture" delay={24} />

          <WordReveal
            text="Meet Gemini 4 Neon"
            highlightWord="Neon"
            delay={34}
            stagger={6}
            fontSize={124}
          />

          <div
            style={{
              width: lineW,
              height: 2,
              background: `linear-gradient(90deg, transparent, ${theme.colors.primary}, transparent)`,
            }}
          />

          <Entrance delay={66} offsetY={26}>
            <p
              style={{
                margin: 0,
                fontFamily: theme.fonts.body,
                fontWeight: 400,
                fontSize: 32,
                color: theme.colors.textMuted,
                letterSpacing: "-0.01em",
                textAlign: "center",
                maxWidth: 920,
              }}
            >
              Multimodal intelligence engineered for reasoning, creation, and real-time action.
            </p>
          </Entrance>
        </AbsoluteFill>
      </SceneExitWrapper>
    </AbsoluteFill>
  );
};
