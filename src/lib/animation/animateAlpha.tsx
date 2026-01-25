"use client";

import { useRef } from "react";
import gsap from "@lib/gsap";
import { useBaseAnimation } from "./useBaseAnimation";

interface AnimateAlphaOptions {
  animation?: {
    duration?: number;
    ease?: string;
    delay?: number;
    yPercent?: number;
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

export function useAnimateAlpha(options: AnimateAlphaOptions = {}) {
  const {
    animation: animationOptions = {
      duration: 1.6,
      ease: "expo.out",
      delay: 0.2,
      yPercent: 100,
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

  // Store the original opacity value
  const originalOpacityRef = useRef<number>(1);

  const { ref } = useBaseAnimation(
    { intersection: intersectionOptions, stagger: staggerOptions },
    {
      onEnter: (element, staggerDelay = 0) => {
        gsap.to(element, {
          autoAlpha: originalOpacityRef.current,

          duration: animationOptions.duration,
          ease: animationOptions.ease,
          delay: (animationOptions.delay || 0) + staggerDelay,
        });
      },
      onExit: (element) => {
        gsap.killTweensOf(element);
        gsap.set(element, {
          autoAlpha: 0,
        });
      },
      onInitialSetup: (element) => {
        // Capture the original opacity before any GSAP modifications
        const computedStyle = window.getComputedStyle(element);
        originalOpacityRef.current = parseFloat(computedStyle.opacity) || 1;

        // Set initial state
        gsap.set(element, {
          autoAlpha: 0,
        });
      },
      onCleanup: (element) => {
        gsap.killTweensOf(element);
      },
    }
  );

  return { ref };
}
