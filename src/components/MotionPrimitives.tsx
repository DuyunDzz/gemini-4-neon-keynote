import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { theme } from "../theme";

/**
 * Layer 1: Animated ambient mesh + architectural grid (never flat solid bg)
 */
export const BgMesh: React.FC<{
  orbShiftX?: number;
  orbShiftY?: number;
  intensity?: number;
}> = ({ orbShiftX = 0, orbShiftY = 0, intensity = 1 }) => {
  const frame = useCurrentFrame();
  const d1 = Math.sin(frame / 90) * 70;
  const d2 = Math.cos(frame / 110) * 55;
  const gridDrift = interpolate(frame, [0, 600], [0, -64], {
    easing: theme.ease.inOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: theme.colors.bg, overflow: "hidden" }}>
      {/* Subtle architectural perspective grid */}
      <div
        style={{
          position: "absolute",
          inset: -120,
          backgroundImage: `
            linear-gradient(to right, rgba(148, 163, 184, 0.045) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(148, 163, 184, 0.045) 1px, transparent 1px)
          `,
          backgroundSize: "96px 96px",
          transform: `translateY(${gridDrift}px)`,
          maskImage:
            "radial-gradient(ellipse 75% 70% at 50% 50%, black 20%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 75% 70% at 50% 50%, black 20%, transparent 100%)",
        }}
      />
      {/* Primary Neon Cyan orb */}
      <div
        style={{
          position: "absolute",
          width: 1300,
          height: 1300,
          borderRadius: "50%",
          top: -480 + orbShiftY,
          left: -260 + d1 + orbShiftX,
          filter: "blur(90px)",
          opacity: 0.34 * intensity,
          background: `radial-gradient(circle, ${theme.colors.primary}66 0%, transparent 64%)`,
        }}
      />
      {/* Secondary Deep Indigo orb */}
      <div
        style={{
          position: "absolute",
          width: 1100,
          height: 1100,
          borderRadius: "50%",
          bottom: -440 - orbShiftY,
          right: -240 - d2 - orbShiftX,
          filter: "blur(100px)",
          opacity: 0.28 * intensity,
          background: `radial-gradient(circle, ${theme.colors.accent}55 0%, transparent 66%)`,
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * Layer 4: Unifying color grade overlay
 */
export const Grade: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents: "none" }}>
    <AbsoluteFill
      style={{
        backgroundColor: theme.colors.primary,
        mixBlendMode: "soft-light",
        opacity: 0.12,
      }}
    />
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, rgba(5,7,12,0.22) 0%, transparent 22%, transparent 78%, rgba(5,7,12,0.34) 100%)",
      }}
    />
  </AbsoluteFill>
);

/**
 * Layer 5a: Procedural SVG film grain (zero asset files)
 */
export const Grain: React.FC = () => {
  const frame = useCurrentFrame();
  const noise = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2'/%3E%3C/filter%3E%3Crect width='220' height='220' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E")`;
  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        backgroundImage: noise,
        backgroundSize: "220px",
        backgroundPosition: `${(frame * 11) % 220}px ${(frame * 17) % 220}px`,
        opacity: 0.045,
        mixBlendMode: "overlay",
      }}
    />
  );
};

/**
 * Layer 5b: Subtle cinematic vignette
 */
export const Vignette: React.FC = () => (
  <AbsoluteFill
    style={{
      pointerEvents: "none",
      background:
        "radial-gradient(ellipse at center, transparent 58%, rgba(0,0,0,0.42) 100%)",
    }}
  />
);

/**
 * Scene exit wrapper: faster than entrance (10 frames, easeIn)
 */
export const SceneExitWrapper: React.FC<{
  children: React.ReactNode;
  exitDuration?: number;
}> = ({ children, exitDuration = 12 }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const startExit = durationInFrames - exitDuration;

  const opacity = interpolate(frame, [startExit, durationInFrames - 2], [1, 0], {
    easing: theme.ease.in,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const translateY = interpolate(
    frame,
    [startExit, durationInFrames - 2],
    [0, -32],
    {
      easing: theme.ease.in,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );
  const scale = interpolate(
    frame,
    [startExit, durationInFrames - 2],
    [1, 0.97],
    {
      easing: theme.ease.in,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  return (
    <AbsoluteFill
      style={{
        opacity,
        transform: `translateY(${translateY}px) scale(${scale})`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

/**
 * Multi-property spring entrance (opacity + translateY + scale)
 */
export const Entrance: React.FC<{
  delay?: number;
  offsetY?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ delay = 0, offsetY = 44, children, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: theme.spring.smooth,
  });
  const clamped = frame < delay ? 0 : p;

  return (
    <div
      style={{
        opacity: clamped,
        transform: `translateY(${interpolate(clamped, [0, 1], [offsetY, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })}px) scale(${interpolate(clamped, [0, 1], [0.94, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })})`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/**
 * Word-by-word kinetic reveal with optional hero highlight word
 */
export const WordReveal: React.FC<{
  text: string;
  highlightWord?: string;
  delay?: number;
  stagger?: number;
  fontSize?: number;
  align?: "left" | "center";
  style?: React.CSSProperties;
}> = ({
  text,
  highlightWord,
  delay = 0,
  stagger = 4,
  fontSize = 96,
  align = "center",
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const words = text.split(" ");

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: align === "center" ? "center" : "flex-start",
        columnGap: Math.round(fontSize * 0.28),
        rowGap: Math.round(fontSize * 0.14),
        fontFamily: theme.fonts.display,
        fontWeight: 800,
        fontSize,
        letterSpacing: "-0.035em",
        lineHeight: 1.06,
        color: theme.colors.text,
        ...style,
      }}
    >
      {words.map((word, i) => {
        const wordDelay = delay + i * stagger;
        const p = spring({
          frame: Math.max(0, frame - wordDelay),
          fps,
          config: theme.spring.snappy,
        });
        const vis = frame < wordDelay ? 0 : p;
        const isHero =
          highlightWord &&
          word.replace(/[.,!?]/g, "").toLowerCase() ===
            highlightWord.toLowerCase();

        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              opacity: vis,
              transform: `translateY(${interpolate(vis, [0, 1], [38, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}px) scale(${interpolate(vis, [0, 1], [0.92, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })})`,
              color: isHero ? theme.colors.primary : theme.colors.text,
              textShadow: isHero
                ? `0 0 48px ${theme.colors.glowStrong}, 0 0 100px ${theme.colors.glow}`
                : "none",
            }}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
};

/**
 * Animated numeric counter with tabular-nums
 */
export const AnimatedCounter: React.FC<{
  target: number;
  delay?: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  fontSize?: number;
  color?: string;
  glow?: boolean;
}> = ({
  target,
  delay = 0,
  suffix = "",
  prefix = "",
  decimals = 0,
  fontSize = 112,
  color = theme.colors.text,
  glow = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 28, stiffness: 55, mass: 1 },
  });
  const val = frame < delay ? 0 : interpolate(p, [0, 1], [0, target], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const formatted =
    decimals > 0
      ? val.toFixed(decimals)
      : Math.round(val).toLocaleString("en-US");

  return (
    <span
      style={{
        fontFamily: theme.fonts.mono,
        fontWeight: 700,
        fontSize,
        fontVariantNumeric: "tabular-nums",
        letterSpacing: "-0.04em",
        color,
        textShadow: glow ? `0 0 56px ${theme.colors.glow}` : "none",
      }}
    >
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
};

/**
 * Gemini 4 Neon 4-point luminous star emblem with staggered radial energy
 */
export const GeminiStarMark: React.FC<{
  size?: number;
  delay?: number;
  showRings?: boolean;
}> = ({ size = 180, delay = 0, showRings = true }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: theme.spring.bouncy,
  });
  const vis = frame < delay ? 0 : p;
  const rot = interpolate(vis, [0, 1], [-65, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const breathe = 1 + Math.sin(frame / 36) * 0.025;
  const ringExpand = interpolate(frame - delay, [6, 54], [0.55, 1.55], {
    easing: theme.ease.out,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ringOpacity = interpolate(frame - delay, [6, 20, 54], [0, 0.55, 0], {
    easing: theme.ease.out,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "relative",
        width: size,
        height: size,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {showRings && (
        <div
          style={{
            position: "absolute",
            width: size * 1.4,
            height: size * 1.4,
            borderRadius: "50%",
            border: `2px solid ${theme.colors.primary}`,
            opacity: ringOpacity,
            transform: `scale(${ringExpand})`,
            boxShadow: `0 0 40px ${theme.colors.glow}`,
          }}
        />
      )}
      <svg
        width={size}
        height={size}
        viewBox="0 0 200 200"
        style={{
          opacity: vis,
          transform: `scale(${vis * breathe}) rotate(${rot}deg)`,
          filter: `drop-shadow(0 0 ${Math.round(size * 0.22)}px ${theme.colors.glowStrong})`,
        }}
      >
        <defs>
          <linearGradient id="neonStarGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E0F2FE" />
            <stop offset="45%" stopColor={theme.colors.primary} />
            <stop offset="100%" stopColor={theme.colors.accent} />
          </linearGradient>
        </defs>
        <path
          d="M100 10 C104 68, 132 96, 190 100 C132 104, 104 132, 100 190 C96 132, 68 104, 10 100 C68 96, 96 68, 100 10 Z"
          fill="url(#neonStarGrad)"
        />
      </svg>
    </div>
  );
};

/**
 * Glassmorphism card container (Linear/Apple keynote aesthetic)
 */
export const GlassCard: React.FC<{
  children: React.ReactNode;
  hero?: boolean;
  style?: React.CSSProperties;
}> = ({ children, hero = false, style }) => (
  <div
    style={{
      background: theme.colors.surface,
      border: `1px solid ${
        hero ? "rgba(56, 189, 248, 0.45)" : theme.colors.surfaceBorder
      }`,
      borderRadius: 28,
      padding: "36px 40px",
      boxShadow: hero
        ? `0 24px 80px -20px rgba(0,0,0,0.75), 0 0 60px ${theme.colors.primary}33`
        : "0 24px 64px -20px rgba(0,0,0,0.65)",
      backdropFilter: "blur(24px)",
      ...style,
    }}
  >
    {children}
  </div>
);

/**
 * Small technical eyebrow label
 */
export const Eyebrow: React.FC<{ text: string; delay?: number }> = ({
  text,
  delay = 0,
}) => (
  <Entrance delay={delay} offsetY={20}>
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 12,
        padding: "10px 22px",
        borderRadius: 999,
        backgroundColor: theme.colors.primaryDim,
        border: `1px solid rgba(56, 189, 248, 0.3)`,
        fontFamily: theme.fonts.mono,
        fontWeight: 600,
        fontSize: 20,
        letterSpacing: "0.12em",
        textTransform: "uppercase",
        color: theme.colors.primary,
      }}
    >
      <span
        style={{
          width: 8,
          height: 8,
          borderRadius: "50%",
          backgroundColor: theme.colors.primary,
          boxShadow: `0 0 12px ${theme.colors.primary}`,
        }}
      />
      {text}
    </div>
  </Entrance>
);
