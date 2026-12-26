import { Easing } from "remotion";
import { loadFont as loadPlusJakartaSans } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadJetBrainsMono } from "@remotion/google-fonts/JetBrainsMono";

const displayFont = loadPlusJakartaSans("normal", {
  weights: ["600", "700", "800"],
  subsets: ["latin"],
});
const bodyFont = loadInter("normal", {
  weights: ["400", "500", "600"],
  subsets: ["latin"],
});
const monoFont = loadJetBrainsMono("normal", {
  weights: ["500", "600", "700"],
  subsets: ["latin"],
});

export const theme = {
  fps: 60,
  width: 1920,
  height: 1080,
  bpm: 120,
  colors: {
    bg: "#05070C",
    bgAlt: "#0D111C",
    surface: "rgba(15, 22, 38, 0.72)",
    surfaceBorder: "rgba(148, 163, 184, 0.16)",
    primary: "#38BDF8", // Neon Cyan — THE single hero color
    primaryDim: "rgba(56, 189, 248, 0.14)",
    accent: "#818CF8", // Deep Indigo — ambient depth only
    text: "#F8FAFC",
    textMuted: "#94A3B8",
    textDim: "#64748B",
    glow: "rgba(56, 189, 248, 0.45)",
    glowStrong: "rgba(56, 189, 248, 0.65)",
  },
  fonts: {
    display: displayFont.fontFamily,
    body: bodyFont.fontFamily,
    mono: monoFont.fontFamily,
  },
  ease: {
    out: Easing.bezier(0.16, 1, 0.3, 1),
    inOut: Easing.bezier(0.83, 0, 0.17, 1),
    in: Easing.bezier(0.7, 0, 0.84, 0),
  },
  spring: {
    snappy: { damping: 15, stiffness: 180, mass: 0.6 },
    smooth: { damping: 22, stiffness: 100, mass: 1.0 },
    bouncy: { damping: 12, stiffness: 190, mass: 0.7 },
  },
} as const;
