"use client";

import { useRef } from "react";
import cx from "classix";
import Button from "./Button";
import type { Link } from "@/types/data";

import { useAnimateColorText } from "@/lib/animation/animateColorText";
import { useAnimateAlpha } from "@/lib/animation/animateAlpha";

export default function HeadingGroup({
  heading,
  subheading,
  children,
  className,
  button,
}: {
  heading?: string;
  children?: React.ReactNode;
  subheading: string;
  className?: string;
  button: Link;
}) {
  const { ref } = useAnimateColorText();
  const { ref: alphaRef } = useAnimateAlpha();
  const { ref: buttonRef } = useAnimateAlpha();

  return (
    <div className={cx("mx-auto text-center", className)}>
      {children && (
        <h2
          ref={ref as React.RefObject<HTMLHeadingElement>}
          className="text-32 mx-auto lg:w-[70%] lg:text-64"
        >
          {children}
        </h2>
      )}
      {heading && (
        <h2 className="text-32 lg:w-[70%] mx-auto lg:text-64">{heading}</h2>
      )}
      {subheading && (
        <p
          className="text-16 opacity-65 mt-15"
          ref={alphaRef as React.RefObject<HTMLParagraphElement>}
        >
          {subheading}
        </p>
      )}
      {button && (
        <Button
          ref={buttonRef as React.RefObject<HTMLButtonElement>}
          className="mt-22"
          {...button}
        />
      )}
    </div>
  );
}
