"use client";

import { useRef } from "react";
import gsap from "@lib/gsap";
import { useBaseAnimation } from "./useBaseAnimation";

interface AnimateSvgLinesOptions {
  animation?: {
    duration?: number;
    ease?: string;
    delay?: number;
  };
  intersection?: {
    threshold?: number | number[];
    rootMargin?: string;
    triggerOnce?: boolean;
  };
  selector?: string;
}

export function useAnimateSvgLines(options: AnimateSvgLinesOptions = {}) {
  const {
    animation: animationOptions = {
      duration: 3,
      ease: "none",
      delay: 0,
    },
    intersection: intersectionOptions = {
      threshold: 0.01,
      rootMargin: "0px",
      triggerOnce: false,
    },
    selector = '[id^="sss"]',
  } = options;

  const timelinesRef = useRef<gsap.core.Timeline[]>([]);

  const { ref } = useBaseAnimation(
    { intersection: intersectionOptions },
    {
      onEnter: (element, staggerDelay = 0) => {
        // Resume all timelines
        timelinesRef.current.forEach((timeline) => {
          timeline.play();
        });
      },
      onExit: (element) => {
        // Pause all timelines
        timelinesRef.current.forEach((timeline) => {
          timeline.pause();
        });
      },
      onInitialSetup: (element) => {
        const svgElement = element as SVGSVGElement;
        if (!svgElement) return;

        // Get the SVG viewBox to determine the midpoint
        const viewBox = svgElement.viewBox.baseVal;
        const midpoint = viewBox.x + viewBox.width / 2;

        // Find all elements matching the selector
        const sssElements = svgElement.querySelectorAll(selector);

        sssElements.forEach((el) => {
          const animElement = el as SVGGraphicsElement;
          const parentGroup =
            animElement.parentElement as unknown as SVGGraphicsElement;
          if (!parentGroup) return;

          // Get the bounding box of the parent group to calculate its width
          const parentBox = parentGroup.getBBox();
          const elementBox = animElement.getBBox();

          // Calculate the distance to move (parent width minus element width)
          const moveDistance = parentBox.width - elementBox.width;

          // Check if element is past the midpoint
          const elementCenterX = elementBox.x + elementBox.width / 2;
          const isPastMidpoint = elementCenterX > midpoint;

          // Create a timeline for this element
          const timeline = gsap.timeline({
            repeat: -1,
            paused: true,
          });

          // Elements past the midpoint move in the opposite direction (negative)
          const targetX = isPastMidpoint ? -moveDistance : moveDistance;
          const halfDuration = animationOptions.duration / 2;

          // Animate to center with scale growing to 5x
          timeline.to(
            animElement,
            {
              x: targetX / 2,
              scaleX: 5,
              duration: halfDuration,
              ease: animationOptions.ease,
            },
            0
          );

          // Animate to end with scale returning to 1x
          timeline.to(
            animElement,
            {
              x: targetX,
              scaleX: 1,
              duration: halfDuration,
              ease: animationOptions.ease,
            },
            halfDuration
          );

          timelinesRef.current.push(timeline);
        });
      },
      onCleanup: (element) => {
        // Kill all timelines
        timelinesRef.current.forEach((timeline) => {
          timeline.kill();
        });
        timelinesRef.current = [];
      },
    }
  );

  return { ref };
}
