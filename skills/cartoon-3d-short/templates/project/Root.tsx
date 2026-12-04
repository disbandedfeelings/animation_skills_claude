import React from "react";
import { Composition } from "remotion";
import { PinatuboShort, PIN_FRAMES } from "./videos/pinatubo/Pinatubo";
import { PromoShort, PROMO_FRAMES } from "./videos/promo/Promo";

export const Root: React.FC = () => (
  <>
    <Composition id="PinatuboShort" component={PinatuboShort} durationInFrames={PIN_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="PromoShort" component={PromoShort} durationInFrames={PROMO_FRAMES} fps={30} width={1080} height={1920} />
  </>
);
