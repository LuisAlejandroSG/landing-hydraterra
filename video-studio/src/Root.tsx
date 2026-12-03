import React from "react";
import { Composition } from "remotion";
import { HydraTerraPromo } from "./HydraTerraPromo";
import {
  TOTAL_DURATION_FRAMES,
  VIDEO_FPS,
  VIDEO_HEIGHT,
  VIDEO_WIDTH,
} from "./theme";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="HydraTerraPromo"
        component={HydraTerraPromo}
        durationInFrames={TOTAL_DURATION_FRAMES}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />
    </>
  );
};
