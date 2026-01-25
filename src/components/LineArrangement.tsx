"use client";

import HorizontalScroll from "./HorizontalScroll";
import { useAnimateAlpha } from "@/lib/animation/animateAlpha";

interface LineArrangementProps {
  variant: "pageBreak" | "galileo";
  className?: string;
  speed?: number; // Duration in seconds for one complete scroll cycle
}

export default function LineArrangement({
  variant = "pageBreak",
  className,
  speed = 20,
}: LineArrangementProps) {
  const imageSrc =
    variant === "pageBreak"
      ? "/images/line_arrangement_page_break.svg"
      : "/images/line_arrangement_galileo.svg";

  const altText = variant === "pageBreak" ? "Vertical Lines" : "Galileo";

  // Add alpha animation for smooth fade-in - match LogoCanvas timing
  const { ref } = useAnimateAlpha({
    animation: {
      duration: 2.5,
      ease: "power2.out",
      delay: 0.3,
    },
    intersection: {
      threshold: 0.01,
      rootMargin: "0px",
      triggerOnce: true,
    },
  });

  return (
    <div ref={ref as React.RefObject<HTMLDivElement>}>
      <HorizontalScroll
        src={imageSrc}
        alt={altText}
        className={className}
        speed={speed}
        direction="right"
      />
    </div>
  );
}
