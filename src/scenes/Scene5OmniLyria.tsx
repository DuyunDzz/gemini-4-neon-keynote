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

const BARS = 24;

export const Scene5OmniLyria: React.FC = () => {
  const frame = useCurrentFrame();
  const playheadPct = interpolate(frame, [30, 420], [5, 95], {
    easing: theme.ease.inOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <BgMesh orbShiftX={-100} orbShiftY={-110} />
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
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <Eyebrow text="Cinema & Audio Generation" delay={6} />
            <WordReveal
              text="Motion and Music, Native to the Model"
              highlightWord="Native"
              delay={16}
              stagger={5}
              fontSize={78}
              align="left"
            />
          </div>

          <div style={{ display: "flex", gap: 36 }}>
            {/* Left Card: Omni Video */}
            <Entrance delay={32} style={{ flex: 1 }}>
              <GlassCard
                hero
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 24,
                  height: "100%",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span
                    style={{
                      fontFamily: theme.fonts.display,
                      fontWeight: 800,
                      fontSize: 44,
                      color: theme.colors.primary,
                    }}
                  >
                    Omni Video
                  </span>
                  <span
                    style={{
                      fontFamily: theme.fonts.mono,
                      fontSize: 20,
                      fontWeight: 600,
                      color: theme.colors.text,
                      padding: "8px 16px",
                      borderRadius: 999,
                      backgroundColor: "rgba(56,189,248,0.16)",
                    }}
                  >
                    4K · NATIVE AUDIO
                  </span>
                </div>

                <p
                  style={{
                    margin: 0,
                    fontFamily: theme.fonts.body,
                    fontSize: 23,
                    lineHeight: 1.5,
                    color: theme.colors.textMuted,
                  }}
                >
                  Text-to-video with audio cues, first &amp; last frame control,
                  reference-image consistency, extensions, and looping GIFs.
                </p>

                {/* Animated Video Timeline Graphic */}
                <div
                  style={{
                    marginTop: 12,
                    padding: 20,
                    borderRadius: 18,
                    backgroundColor: "rgba(5,7,12,0.65)",
                    border: `1px solid ${theme.colors.surfaceBorder}`,
                    position: "relative",
                  }}
                >
                  <div style={{ display: "flex", gap: 10 }}>
                    {[0, 1, 2, 3, 4].map((seg) => (
                      <div
                        key={seg}
                        style={{
                          flex: 1,
                          height: 64,
                          borderRadius: 10,
                          background: `linear-gradient(135deg, rgba(56,189,248,${
                            0.14 + seg * 0.04
                          }), rgba(129,140,248,0.18))`,
                          border: "1px solid rgba(148,163,184,0.18)",
                        }}
                      />
                    ))}
                  </div>
                  {/* Playhead */}
                  <div
                    style={{
                      position: "absolute",
                      top: 10,
                      bottom: 10,
                      left: `${playheadPct}%`,
                      width: 3,
                      backgroundColor: theme.colors.primary,
                      boxShadow: `0 0 18px ${theme.colors.primary}`,
                    }}
                  />
                </div>
              </GlassCard>
            </Entrance>

            {/* Right Card: Lyria 3 Music */}
            <Entrance delay={44} style={{ flex: 1 }}>
              <GlassCard
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 24,
                  height: "100%",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span
                    style={{
                      fontFamily: theme.fonts.display,
                      fontWeight: 800,
                      fontSize: 44,
                      color: theme.colors.text,
                    }}
                  >
                    Lyria 3
                  </span>
                  <span
                    style={{
                      fontFamily: theme.fonts.mono,
                      fontSize: 20,
                      fontWeight: 600,
                      color: theme.colors.textMuted,
                      padding: "8px 16px",
                      borderRadius: 999,
                      backgroundColor: "rgba(148,163,184,0.12)",
                    }}
                  >
                    SYNTHID AUDIO
                  </span>
                </div>

                <p
                  style={{
                    margin: 0,
                    fontFamily: theme.fonts.body,
                    fontSize: 23,
                    lineHeight: 1.5,
                    color: theme.colors.textMuted,
                  }}
                >
                  High-fidelity music from text, images, or video with granular
                  control over tempo, genre, arrangement, and emotional mood.
                </p>

                {/* Reactive 24-Bar Audio Spectrum */}
                <div
                  style={{
                    marginTop: 12,
                    height: 104,
                    padding: "16px 20px",
                    borderRadius: 18,
                    backgroundColor: "rgba(5,7,12,0.65)",
                    border: `1px solid ${theme.colors.surfaceBorder}`,
                    display: "flex",
                    alignItems: "flex-end",
                    justifyContent: "space-between",
                    gap: 8,
                  }}
                >
                  {Array.from({ length: BARS }).map((_, i) => {
                    const wave =
                      0.25 +
                      0.75 *
                        Math.abs(
                          Math.sin(frame / 11 + i * 0.48) *
                            Math.cos(frame / 19 - i * 0.25)
                        );
                    return (
                      <div
                        key={i}
                        style={{
                          flex: 1,
                          height: `${Math.round(wave * 100)}%`,
                          borderRadius: 999,
                          background: `linear-gradient(180deg, ${theme.colors.primary}, ${theme.colors.accent})`,
                        }}
                      />
                    );
                  })}
                </div>
              </GlassCard>
            </Entrance>
          </div>
        </AbsoluteFill>
      </SceneExitWrapper>
    </AbsoluteFill>
  );
};
