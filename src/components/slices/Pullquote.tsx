"use client";

import GradientMask from "../GradientMask";
import Slice from "../Slice";
import PullquoteLines from "./PullquoteLines";

import { useAnimateAlpha, useAnimateColorText } from "@/lib/animation";

interface PullquoteProps {
  heading: string;
  upperEyebrow: string;
  lowerEyebrow: string;
}

export default function Pullquote({
  heading,
  upperEyebrow,
  lowerEyebrow,
}: PullquoteProps) {
  const { ref } = useAnimateColorText();
  const { ref: alphaRef } = useAnimateAlpha();
  return (
    <Slice className="flex relative text-center flex-col py-70 gap-y-97 lg:gap-y-265">
      <div
        ref={alphaRef as React.RefObject<HTMLDivElement>}
        className="text-14-mono relative z-3 opacity-50 font-mono uppercase"
      >
        {upperEyebrow}
      </div>

      <h2
        ref={ref as React.RefObject<HTMLHeadingElement>}
        className="text-32 relative z-3 lg:text-64 md:w-[79%] lg:w-[72%] mx-auto"
      >
        {heading}
      </h2>

      <div className="text-14-mono relative z-3 opacity-50 font-mono uppercase">
        {lowerEyebrow}
      </div>
      <GradientMask position="top" className="z-2 h-190 lg:h-350" />
      <PullquoteLines className="absolute z-1 top-0 left-0 w-full h-auto" />
      <PullquoteLines className="w-full h-auto absolute bottom-0 left-0 z-1 rotate-180" />
      <GradientMask position="bottom" className="z-2 h-190 lg:h-350" />
    </Slice>
  );
}
