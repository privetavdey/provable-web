"use client";

import gsap from "@lib/gsap";
import { useBaseAnimation } from "./useBaseAnimation";

interface AnimateSlideOptions {
  animation?: {
    duration?: number;
    ease?: string;
    delay?: number;
    direction?: "up" | "down" | "left" | "right";
    distance?: number;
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

export function useAnimateSlide(options: AnimateSlideOptions = {}) {
  const {
    animation: animationOptions = {
      duration: 0.8,
      ease: "expo.out",
      delay: 0.2,
      direction: "up",
      distance: 50,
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

  const getTransformValues = (direction: string, distance: number) => {
    switch (direction) {
      case "up":
        return { y: distance, x: 0 };
      case "down":
        return { y: -distance, x: 0 };
      case "left":
        return { x: distance, y: 0 };
      case "right":
        return { x: -distance, y: 0 };
      default:
        return { y: distance, x: 0 };
    }
  };

  const { ref } = useBaseAnimation(
    { intersection: intersectionOptions, stagger: staggerOptions },
    {
      onEnter: (element, staggerDelay = 0) => {
        gsap.to(element, {
          autoAlpha: 1,
          x: 0,
          y: 0,
          duration: animationOptions.duration,
          ease: animationOptions.ease,
          delay: (animationOptions.delay || 0) + staggerDelay,
        });
      },
      onExit: (element) => {
        gsap.killTweensOf(element);
        const transformValues = getTransformValues(
          animationOptions.direction!,
          animationOptions.distance!
        );
        gsap.set(element, {
          autoAlpha: 0,
          ...transformValues,
        });
      },
      onInitialSetup: (element) => {
        const transformValues = getTransformValues(
          animationOptions.direction!,
          animationOptions.distance!
        );
        gsap.set(element, {
          autoAlpha: 0,
          ...transformValues,
        });
      },
      onCleanup: (element) => {
        gsap.killTweensOf(element);
      },
    }
  );

  return { ref };
}
