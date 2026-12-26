import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { theme } from "../theme";
import {
  AnimatedCounter,
  BgMesh,
  Entrance,
  Eyebrow,
  GlassCard,
  SceneExitWrapper,
  WordReveal,
} from "../components/MotionPrimitives";

const METRICS = [
  { target: 30000, suffix: "", label: "Lines of Code", sub: "Full repository reasoning", fill: 0.92 },
  { target: 1500, suffix: "", label: "Document Pages", sub: "PDFs, specs & research", fill: 0.84 },
  { target: 1000, suffix: "", label: "Files per Folder", sub: "100 MB unified context", fill: 0.78 },
];

export const Scene2Context: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const floatY = Math.sin(frame / 42) * 5;

  return (
    <AbsoluteFill>
      <BgMesh orbShiftX={180} orbShiftY={-60} />
      <SceneExitWrapper>
        <AbsoluteFill
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "90px 120px",
            gap: 44,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <Eyebrow text="Long-Context Engine" delay={6} />
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                gap: 36,
                flexWrap: "wrap",
              }}
            >
              <AnimatedCounter
                target={1000000}
                suffix="+"
                delay={14}
                fontSize={128}
                color={theme.colors.primary}
                glow
              />
              <WordReveal
                text="Tokens in Context"
                delay={22}
                stagger={5}
                fontSize={68}
                align="left"
              />
            </div>
          </div>

          <div
            style={{
              display: "flex",
              gap: 32,
              transform: `translateY(${floatY}px)`,
            }}
          >
            {METRICS.map((m, idx) => {
              const barP = spring({
                frame: Math.max(0, frame - (48 + idx * 10)),
                fps,
                config: theme.spring.smooth,
              });
              const barWidth =
                frame < 48 + idx * 10
                  ? 0
                  : interpolate(barP, [0, 1], [0, m.fill * 100], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    });

              return (
                <Entrance
                  key={m.label}
                  delay={34 + idx * 10}
                  style={{ flex: 1 }}
                >
                  <GlassCard
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 18,
                      height: "100%",
                    }}
                  >
                    <AnimatedCounter
                      target={m.target}
                      suffix={m.suffix}
                      delay={42 + idx * 10}
                      fontSize={64}
                      color={theme.colors.text}
                    />
                    <div
                      style={{
                        fontFamily: theme.fonts.display,
                        fontWeight: 700,
                        fontSize: 30,
                        color: theme.colors.text,
                      }}
                    >
                      {m.label}
                    </div>
                    <div
                      style={{
                        fontFamily: theme.fonts.body,
                        fontSize: 22,
                        color: theme.colors.textMuted,
                      }}
                    >
                      {m.sub}
                    </div>
                    <div
                      style={{
                        marginTop: 8,
                        height: 6,
                        width: "100%",
                        borderRadius: 999,
                        backgroundColor: "rgba(148,163,184,0.16)",
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          height: "100%",
                          width: `${barWidth}%`,
                          borderRadius: 999,
                          background: `linear-gradient(90deg, ${theme.colors.accent}, ${theme.colors.primary})`,
                        }}
                      />
                    </div>
                  </GlassCard>
                </Entrance>
              );
            })}
          </div>
        </AbsoluteFill>
      </SceneExitWrapper>
    </AbsoluteFill>
  );
};
