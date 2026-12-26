import React from "react";
import { AbsoluteFill } from "remotion";
import { TransitionSeries, springTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import timing from "./timing.json";
import { Grade, Grain, Vignette } from "./components/MotionPrimitives";
import { Scene1Reveal } from "./scenes/Scene1Reveal";
import { Scene2Context } from "./scenes/Scene2Context";
import { Scene3DeepThink } from "./scenes/Scene3DeepThink";
import { Scene4NanoBanana } from "./scenes/Scene4NanoBanana";
import { Scene5OmniLyria } from "./scenes/Scene5OmniLyria";
import { Scene6Live } from "./scenes/Scene6Live";
import { Scene7Ecosystem } from "./scenes/Scene7Ecosystem";
import { Scene8Finale } from "./scenes/Scene8Finale";

export const Gemini4NeonVideo: React.FC = () => {
  const tDur = timing.transitionFrames;
  const smoothTiming = springTiming({
    config: { damping: 200 },
    durationInFrames: tDur,
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#05070C" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={timing.scenes.scene1_reveal}>
          <Scene1Reveal />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={smoothTiming}
        />

        <TransitionSeries.Sequence durationInFrames={timing.scenes.scene2_context}>
          <Scene2Context />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={smoothTiming}
        />

        <TransitionSeries.Sequence durationInFrames={timing.scenes.scene3_deepthink}>
          <Scene3DeepThink />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-bottom" })}
          timing={smoothTiming}
        />

        <TransitionSeries.Sequence durationInFrames={timing.scenes.scene4_nanobanana}>
          <Scene4NanoBanana />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={smoothTiming}
        />

        <TransitionSeries.Sequence durationInFrames={timing.scenes.scene5_omnilyria}>
          <Scene5OmniLyria />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={smoothTiming}
        />

        <TransitionSeries.Sequence durationInFrames={timing.scenes.scene6_live}>
          <Scene6Live />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={smoothTiming}
        />

        <TransitionSeries.Sequence durationInFrames={timing.scenes.scene7_ecosystem}>
          <Scene7Ecosystem />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={smoothTiming}
        />

        <TransitionSeries.Sequence durationInFrames={timing.scenes.scene8_finale}>
          <Scene8Finale />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* Global Layers 4 & 5: Color Grade + Film Grain + Vignette */}
      <Grade />
      <Grain />
      <Vignette />
    </AbsoluteFill>
  );
};
