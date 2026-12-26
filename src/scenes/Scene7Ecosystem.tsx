import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { theme } from "../theme";
import {
  BgMesh,
  Entrance,
  Eyebrow,
  GlassCard,
  SceneExitWrapper,
  WordReveal,
} from "../components/MotionPrimitives";

const ECOSYSTEM = [
  {
    badge: "RESEARCH",
    title: "Gemini Notebook",
    stat: "500 Notebooks · 300 Sources",
    desc: "Bidirectional NotebookLM sync, interactive Audio Overviews, Cinematic Video Overviews, and study guides.",
    hero: true,
  },
  {
    badge: "DESKTOP",
    title: "Gemini for macOS",
    stat: "Native Apple Silicon",
    desc: "Global shortcuts, system-wide FN voice dictation, live window context capture, and local file automation.",
    hero: false,
  },
  {
    badge: "WORKSPACE",
    title: "Google Ecosystem",
    stat: "Docs · Sheets · Chrome",
    desc: "Deep integration across Gmail, Drive, Docs, Sheets, Slides, and Chrome Auto Browse.",
    hero: false,
  },
];

export const Scene7Ecosystem: React.FC = () => {
  const frame = useCurrentFrame();
  const breatheY = Math.sin(frame / 45) * 4;

  return (
    <AbsoluteFill>
      <BgMesh orbShiftX={200} orbShiftY={-80} />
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
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <Eyebrow text="Connected Everywhere" delay={6} />
            <WordReveal
              text="One Intelligence Across Your Workflow"
              highlightWord="Workflow"
              delay={14}
              stagger={5}
              fontSize={78}
              align="left"
            />
          </div>

          <div
            style={{
              display: "flex",
              gap: 32,
              transform: `translateY(${breatheY}px)`,
            }}
          >
            {ECOSYSTEM.map((item, idx) => (
              <Entrance key={item.title} delay={32 + idx * 10} style={{ flex: 1 }}>
                <GlassCard
                  hero={item.hero}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 18,
                    height: "100%",
                  }}
                >
                  <span
                    style={{
                      fontFamily: theme.fonts.mono,
                      fontSize: 17,
                      fontWeight: 600,
                      letterSpacing: "0.12em",
                      color: item.hero ? theme.colors.primary : theme.colors.textDim,
                    }}
                  >
                    {item.badge}
                  </span>
                  <div
                    style={{
                      fontFamily: theme.fonts.display,
                      fontWeight: 800,
                      fontSize: 38,
                      color: theme.colors.text,
                    }}
                  >
                    {item.title}
                  </div>
                  <div
                    style={{
                      fontFamily: theme.fonts.mono,
                      fontSize: 20,
                      fontWeight: 600,
                      color: item.hero ? theme.colors.primary : theme.colors.accent,
                    }}
                  >
                    {item.stat}
                  </div>
                  <p
                    style={{
                      margin: 0,
                      fontFamily: theme.fonts.body,
                      fontSize: 22,
                      lineHeight: 1.5,
                      color: theme.colors.textMuted,
                    }}
                  >
                    {item.desc}
                  </p>
                </GlassCard>
              </Entrance>
            ))}
          </div>
        </AbsoluteFill>
      </SceneExitWrapper>
    </AbsoluteFill>
  );
};
