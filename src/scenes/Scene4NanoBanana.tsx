import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { theme } from "../theme";
import {
  BgMesh,
  Entrance,
  Eyebrow,
  GlassCard,
  SceneExitWrapper,
  WordReveal,
} from "../components/MotionPrimitives";

const CAPABILITIES = [
  {
    code: "01",
    title: "Text-to-Image",
    detail: "Photorealistic lighting, accurate typography, and multi-language text rendering.",
  },
  {
    code: "02",
    title: "Precision Editing",
    detail: "Conversational image + text edits with localized inpainting and outpainting.",
  },
  {
    code: "03",
    title: "Multi-Image Composition",
    detail: "Blend subjects, transfer styles, and keep visual consistency across scenes.",
  },
];

export const Scene4NanoBanana: React.FC = () => {
  const frame = useCurrentFrame();
  const canvasTilt = interpolate(frame, [0, 420], [-2.5, 1.5], {
    easing: theme.ease.inOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scanX = interpolate(frame, [45, 220], [-20, 120], {
    easing: theme.ease.inOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <BgMesh orbShiftX={140} orbShiftY={120} />
      <SceneExitWrapper>
        <AbsoluteFill
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "90px 120px",
            gap: 48,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: 48,
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <Eyebrow text="Nano Banana 3 · Visual Engine" delay={6} />
              <WordReveal
                text="Create and Edit at Studio Precision"
                highlightWord="Precision"
                delay={16}
                stagger={5}
                fontSize={82}
                align="left"
              />
            </div>

            {/* Floating Studio Canvas Preview Card */}
            <Entrance delay={26}>
              <div
                style={{
                  width: 440,
                  height: 220,
                  borderRadius: 24,
                  border: `1px solid rgba(56, 189, 248, 0.45)`,
                  background: `linear-gradient(135deg, #0E172A 0%, #1E293B 55%, #0C4A6E 100%)`,
                  position: "relative",
                  overflow: "hidden",
                  transform: `rotate(${canvasTilt}deg)`,
                  boxShadow: `0 28px 70px -18px rgba(0,0,0,0.8), 0 0 56px ${theme.colors.primary}33`,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  padding: 24,
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    bottom: 0,
                    width: 90,
                    left: `${scanX}%`,
                    background: `linear-gradient(90deg, transparent, rgba(56,189,248,0.28), transparent)`,
                  }}
                />
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontFamily: theme.fonts.mono,
                    fontSize: 16,
                    color: theme.colors.primary,
                  }}
                >
                  <span>NANO BANANA 3</span>
                  <span>SYNTHID VERIFIED</span>
                </div>
                <div
                  style={{
                    fontFamily: theme.fonts.display,
                    fontWeight: 700,
                    fontSize: 28,
                    color: theme.colors.text,
                  }}
                >
                  Multi-Image Composition
                </div>
              </div>
            </Entrance>
          </div>

          <div style={{ display: "flex", gap: 32 }}>
            {CAPABILITIES.map((cap, idx) => (
              <Entrance key={cap.code} delay={40 + idx * 10} style={{ flex: 1 }}>
                <GlassCard
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 16,
                    height: "100%",
                  }}
                >
                  <span
                    style={{
                      fontFamily: theme.fonts.mono,
                      fontSize: 22,
                      fontWeight: 700,
                      color: theme.colors.primary,
                    }}
                  >
                    {cap.code}
                  </span>
                  <div
                    style={{
                      fontFamily: theme.fonts.display,
                      fontWeight: 700,
                      fontSize: 32,
                      color: theme.colors.text,
                    }}
                  >
                    {cap.title}
                  </div>
                  <div
                    style={{
                      fontFamily: theme.fonts.body,
                      fontSize: 22,
                      lineHeight: 1.45,
                      color: theme.colors.textMuted,
                    }}
                  >
                    {cap.detail}
                  </div>
                </GlassCard>
              </Entrance>
            ))}
          </div>
        </AbsoluteFill>
      </SceneExitWrapper>
    </AbsoluteFill>
  );
};
