import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { theme } from "../theme";
import {
  BgMesh,
  Entrance,
  Eyebrow,
  SceneExitWrapper,
  WordReveal,
} from "../components/MotionPrimitives";

const PILLS = [
  "Natural Voice Conversation",
  "Live Camera Feed",
  "Real-Time Screen Share",
  "YouTube & File Analysis",
];

export const Scene6Live: React.FC = () => {
  const frame = useCurrentFrame();
  const rays = 36;

  return (
    <AbsoluteFill>
      <BgMesh orbShiftX={0} orbShiftY={40} intensity={1.1} />
      <SceneExitWrapper>
        <AbsoluteFill
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "90px 120px",
            gap: 40,
          }}
        >
          <Eyebrow text="Gemini Live · Android & iOS" delay={6} />

          <WordReveal
            text="See. Hear. Reason in Real Time."
            highlightWord="Real"
            delay={14}
            stagger={5}
            fontSize={86}
          />

          {/* Orbital Reactive Voice Ring (single hero glow) */}
          <div
            style={{
              position: "relative",
              width: 280,
              height: 280,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {Array.from({ length: rays }).map((_, i) => {
              const angle = (360 / rays) * i;
              const amp =
                22 +
                Math.abs(Math.sin(frame / 10 + i * 0.45)) * 46;
              return (
                <div
                  key={i}
                  style={{
                    position: "absolute",
                    width: 6,
                    height: amp,
                    borderRadius: 999,
                    backgroundColor: theme.colors.primary,
                    boxShadow:
                      i % 3 === 0 ? `0 0 18px ${theme.colors.glow}` : "none",
                    transformOrigin: "50% 100%",
                    transform: `rotate(${angle}deg) translateY(-92px)`,
                  }}
                />
              );
            })}
            <div
              style={{
                width: 112,
                height: 112,
                borderRadius: "50%",
                background: `radial-gradient(circle, ${theme.colors.primary}44, ${theme.colors.bgAlt})`,
                border: `2px solid ${theme.colors.primary}`,
                boxShadow: `0 0 60px ${theme.colors.glow}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: theme.fonts.mono,
                fontWeight: 700,
                fontSize: 22,
                color: theme.colors.text,
              }}
            >
              LIVE
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: 20,
            }}
          >
            {PILLS.map((pill, idx) => (
              <Entrance key={pill} delay={36 + idx * 8} offsetY={24}>
                <div
                  style={{
                    padding: "16px 30px",
                    borderRadius: 999,
                    backgroundColor: theme.colors.surface,
                    border: `1px solid ${theme.colors.surfaceBorder}`,
                    fontFamily: theme.fonts.body,
                    fontWeight: 500,
                    fontSize: 24,
                    color: theme.colors.text,
                  }}
                >
                  {pill}
                </div>
              </Entrance>
            ))}
          </div>
        </AbsoluteFill>
      </SceneExitWrapper>
    </AbsoluteFill>
  );
};
