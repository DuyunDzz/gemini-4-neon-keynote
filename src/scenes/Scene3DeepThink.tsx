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
  BgMesh,
  Entrance,
  Eyebrow,
  GlassCard,
  SceneExitWrapper,
  WordReveal,
} from "../components/MotionPrimitives";

const LEVELS = [
  {
    name: "Standard",
    tag: "FAST PATH",
    desc: "Instant synthesis for everyday code, writing & analysis.",
    hero: false,
  },
  {
    name: "Extended",
    tag: "MULTI-STEP",
    desc: "Structured verification across complex technical tasks.",
    hero: false,
  },
  {
    name: "Deep Think",
    tag: "PARALLEL ENGINE",
    desc: "Explores multiple hypotheses simultaneously for math, logic & science.",
    hero: true,
  },
];

export const Scene3DeepThink: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const lineProgress = interpolate(frame, [28, 86], [0, 1], {
    easing: theme.ease.out,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pulse = 0.75 + Math.sin(frame / 24) * 0.25;

  return (
    <AbsoluteFill>
      <BgMesh orbShiftX={-220} orbShiftY={80} />
      <SceneExitWrapper>
        <AbsoluteFill
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            padding: "90px 120px",
            gap: 72,
          }}
        >
          {/* Left column: Headline + Reasoning levels */}
          <div
            style={{
              flex: 1.1,
              display: "flex",
              flexDirection: "column",
              gap: 32,
            }}
          >
            <Eyebrow text="Deep Think Architecture" delay={6} />
            <WordReveal
              text="Parallel Reasoning. Verified Answers."
              highlightWord="Parallel"
              delay={16}
              stagger={6}
              fontSize={76}
              align="left"
            />
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {LEVELS.map((lvl, i) => (
                <Entrance key={lvl.name} delay={36 + i * 10} offsetY={30}>
                  <GlassCard
                    hero={lvl.hero}
                    style={{
                      padding: "24px 32px",
                      display: "flex",
                      flexDirection: "column",
                      gap: 8,
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: theme.fonts.display,
                          fontWeight: 700,
                          fontSize: 30,
                          color: lvl.hero ? theme.colors.primary : theme.colors.text,
                        }}
                      >
                        {lvl.name}
                      </span>
                      <span
                        style={{
                          fontFamily: theme.fonts.mono,
                          fontSize: 16,
                          fontWeight: 600,
                          letterSpacing: "0.1em",
                          color: lvl.hero ? theme.colors.primary : theme.colors.textDim,
                        }}
                      >
                        {lvl.tag}
                      </span>
                    </div>
                    <span
                      style={{
                        fontFamily: theme.fonts.body,
                        fontSize: 21,
                        color: theme.colors.textMuted,
                      }}
                    >
                      {lvl.desc}
                    </span>
                  </GlassCard>
                </Entrance>
              ))}
            </div>
          </div>

          {/* Right column: Animated parallel thought graph SVG */}
          <div
            style={{
              flex: 0.9,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="640" height="580" viewBox="0 0 640 580">
              {/* Connecting paths from Input -> 3 parallel branches -> Output */}
              {[130, 290, 450].map((cy, idx) => {
                const nodeP = spring({
                  frame: Math.max(0, frame - (40 + idx * 12)),
                  fps,
                  config: theme.spring.snappy,
                });
                const vis = frame < 40 + idx * 12 ? 0 : nodeP;
                const isMain = idx === 1;
                return (
                  <g key={cy}>
                    <path
                      d={`M 90 290 C 180 290, 200 ${cy}, 300 ${cy} C 410 ${cy}, 430 290, 540 290`}
                      fill="none"
                      stroke={isMain ? theme.colors.primary : "rgba(148,163,184,0.3)"}
                      strokeWidth={isMain ? 4 : 2.5}
                      strokeDasharray="700"
                      strokeDashoffset={700 * (1 - lineProgress)}
                    />
                    <circle
                      cx={300}
                      cy={cy}
                      r={28 * vis}
                      fill={theme.colors.bgAlt}
                      stroke={isMain ? theme.colors.primary : theme.colors.accent}
                      strokeWidth={3}
                    />
                    <text
                      x={300}
                      y={cy + 6}
                      textAnchor="middle"
                      fill={theme.colors.text}
                      fontFamily={theme.fonts.mono}
                      fontSize="16"
                      fontWeight="600"
                      opacity={vis}
                    >
                      H{idx + 1}
                    </text>
                  </g>
                );
              })}

              {/* Input node */}
              <circle
                cx={90}
                cy={290}
                r={34}
                fill={theme.colors.bgAlt}
                stroke={theme.colors.textMuted}
                strokeWidth={2.5}
              />
              <text
                x={90}
                y={296}
                textAnchor="middle"
                fill={theme.colors.text}
                fontFamily={theme.fonts.mono}
                fontSize="16"
                fontWeight="600"
              >
                IN
              </text>

              {/* Converged Verified Output Node (single hero glow) */}
              <circle
                cx={540}
                cy={290}
                r={48}
                fill={theme.colors.primary}
                opacity={0.18 * pulse * lineProgress}
              />
              <circle
                cx={540}
                cy={290}
                r={36}
                fill={theme.colors.bgAlt}
                stroke={theme.colors.primary}
                strokeWidth={4}
              />
              <text
                x={540}
                y={296}
                textAnchor="middle"
                fill={theme.colors.primary}
                fontFamily={theme.fonts.mono}
                fontSize="16"
                fontWeight="700"
              >
                OUT
              </text>
            </svg>
          </div>
        </AbsoluteFill>
      </SceneExitWrapper>
    </AbsoluteFill>
  );
};
