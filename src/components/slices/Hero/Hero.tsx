"use client";

import ArrowRight from "../../ArrowRight";
import Button from "../../Button";
import LineRow from "../../LineRow";
import Canvas from "../../Canvas";
import HeroSubhead from "../HeroSubhead";
import LogoCanvas from "../../LogoCanvas";

interface HeroProps {
  subhead: string;
  cta: {
    label: string;
    target: string;
  };
  leftText: string;
  rightText: string;
  callout: {
    heading: string;
    blurb: string;
    target: string;
    icon?: string;
  };
}

export default function Hero({
  subhead,
  cta,
  callout,
  leftText,
  rightText,
}: HeroProps) {
  return (
    <header className="text-white bw-full flex flex-col relative h-screen justify-between px-margin-1  pb-margin-2 pt-[var(--nav-height)]">
      <Canvas />

      <div className="w-full relative z-3">
        <LogoCanvas lerpFactor={0.1} />
        <div className="flex whitespace-nowrap items-center text-14-mono font-mono uppercase gap-20 w-full mt-32">
          <div>{leftText}</div>
          <LineRow animated={true} />
          <div>{rightText}</div>
        </div>
      </div>

      <div className="w-full relative flex-col gap-16 md:flex-row items-end z-3 justify-between flex">
        <div className="lg:w-[30%]">
          <HeroSubhead subhead={subhead} />
          <Button
            className="mt-24 justify-between lg:w-auto w-full"
            variant="glass"
            label={cta.label}
            iconClassName="rotate-90"
          />
        </div>
        <button
          type="button"
          className="backdrop-blur-sm w-full lg:w-[21%] md:w-1/2 border-white/16 border bg-white/4 px-16 py-21 text-14-mono font-mono text-left uppercase rounded-md"
        >
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-8">
              <h3>{callout.heading}</h3>
              <ArrowRight className="size-16 rotate-90" />
            </div>
            {callout.icon && (
              <img
                src={callout.icon}
                alt={callout.heading}
                className="w-20 h-auto"
              />
            )}
          </div>
          <p className="mt-8 opacity-64 w-full pr-10">{callout.blurb}</p>
        </button>
      </div>
    </header>
  );
}
