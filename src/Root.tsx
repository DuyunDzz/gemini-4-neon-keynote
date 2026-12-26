import React from "react";
import { Composition } from "remotion";
import { Gemini4NeonVideo } from "./Video";
import { theme } from "./theme";
import timing from "./timing.json";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="Gemini4NeonKeynote"
      component={Gemini4NeonVideo}
      durationInFrames={timing.totalFrames}
      fps={theme.fps}
      width={theme.width}
      height={theme.height}
    />
  );
};
