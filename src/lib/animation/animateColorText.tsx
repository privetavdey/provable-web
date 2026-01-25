"use client";

import { useRef } from "react";
import { SplitText } from "@lib/gsap";
import gsap from "@lib/gsap";
import { useBaseAnimation } from "./useBaseAnimation";

interface AnimateColorTextOptions {
  splitText?: {
    type?: string;
    linesClass?: string;
    wordsClass?: string;
    charsClass?: string;
  };
  animation?: {
    duration?: number;
    ease?: string;
    stagger?: number;
    delay?: number;
    color?: string;
  };
  intersection?: {
    threshold?: number | number[];
    rootMargin?: string;
    triggerOnce?: boolean;
  };
  stagger?: {
    enabled?: boolean;
    groupThreshold?: number;
    staggerAmount?: number;
  };
}

export function useAnimateColorText(options: AnimateColorTextOptions = {}) {
  const {
    animation: animationOptions = {
      duration: 0.1,
      ease: "expo.out",
      stagger: 0.01,
      delay: 0.2,
      color: "#957BFE",
    },
    intersection: intersectionOptions = {
      threshold: 0.01,
      rootMargin: "0px",
      triggerOnce: false,
    },
    stagger: staggerOptions = {
      enabled: false,
      groupThreshold: 500,
      staggerAmount: 0.1,
    },
  } = options;

  const split = useRef<SplitText | null>(null);
  const svgs = useRef<SVGElement[]>([]);
  const svgDelays = useRef<number[]>([]);

  const { ref } = useBaseAnimation(
    { intersection: intersectionOptions, stagger: staggerOptions },
    {
      onEnter: (element, staggerDelay = 0) => {
        if (!split.current || !split.current.chars) return;

        gsap.set(split.current.chars, {
          color: animationOptions.color,
        });

        // Set color on SVG parent elements as well
        if (svgs.current.length > 0) {
          gsap.set(svgs.current, {
            color: animationOptions.color,
          });
        }

        const totalDelay = (animationOptions.delay || 0) + staggerDelay;

        gsap.to(split.current.chars, {
          autoAlpha: 1,
          duration: animationOptions.duration,
          stagger: animationOptions.stagger,
          delay: totalDelay,
        });

        // Animate SVGs with calculated delays based on their position
        if (svgs.current.length > 0) {
          svgs.current.forEach((svg, index) => {
            const svgDelay = totalDelay + svgDelays.current[index];

            gsap.to(svg, {
              autoAlpha: 1,
              duration: animationOptions.duration,
              delay: svgDelay,
            });

            gsap.to(svg, {
              color: "black",
              duration: animationOptions.duration,
              delay: svgDelay + 0.15,
            });
          });
        }

        gsap.to(split.current.chars, {
          color: "black",
          duration: animationOptions.duration,
          stagger: animationOptions.stagger,
          delay: totalDelay + 0.15,
        });
      },
      onExit: (element) => {
        if (!split.current || !split.current.chars) return;

        gsap.killTweensOf(split.current.chars);
        gsap.set(split.current.chars, {
          autoAlpha: 0,
        });

        if (svgs.current.length > 0) {
          gsap.killTweensOf(svgs.current);
          gsap.set(svgs.current, {
            autoAlpha: 0,
          });
        }
      },
      onInitialSetup: (element) => {
        split.current = new SplitText(element, {
          type: "words, chars",
        });

        gsap.set(split.current.chars, {
          autoAlpha: 0,
        });

        // Prevent words from wrapping to new lines
        if (split.current.words) {
          gsap.set(split.current.words, {
            whiteSpace: "nowrap",
            display: "inline-block",
          });
        }

        // Find all SVG elements within the container
        svgs.current = Array.from(element.querySelectorAll("svg"));

        if (svgs.current.length > 0) {
          gsap.set(svgs.current, {
            autoAlpha: 0,
          });

          // Estimate delay for each SVG based on character count before it
          svgDelays.current = svgs.current.map((svg) => {
            // Count how many text nodes/characters come before this SVG in the DOM
            let charCountBeforeSvg = 0;

            if (split.current?.chars) {
              // Walk through the chars array and count how many come before the SVG in DOM order
              for (let i = 0; i < split.current.chars.length; i++) {
                const char = split.current.chars[i];
                // If this character's parent comes before the SVG's parent in the DOM, count it
                if (
                  svg.compareDocumentPosition(char) &
                  Node.DOCUMENT_POSITION_PRECEDING
                ) {
                  charCountBeforeSvg = i + 1;
                }
              }
            }

            // Calculate the stagger delay based on estimated character position
            return charCountBeforeSvg * (animationOptions.stagger || 0.01);
          });
        }
      },
      onCleanup: (element) => {
        if (split.current) {
          gsap.killTweensOf(split.current.chars);
          // Revert SplitText to clean up DOM nodes and prevent memory leaks
          split.current.revert();
          split.current = null;
        }
        if (svgs.current.length > 0) {
          gsap.killTweensOf(svgs.current);
          svgs.current = [];
        }
        svgDelays.current = [];
      },
    }
  );

  return { ref };
}
