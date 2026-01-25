"use client";

import { useRef, useLayoutEffect, useContext, useCallback } from "react";
import { StaggerContext } from "./StaggerContext";

interface StaggeredAnimationOptions {
  groupThreshold?: number; // pixels - default 50 (elements within this Y distance are grouped together)
  staggerAmount?: number; // seconds - default 0.1 (delay between each element, based on X position)
}

interface StaggeredAnimationReturn {
  ref: React.RefObject<HTMLElement | null>;
  staggerDelay: number;
  groupId: string;
}

export function useStaggeredAnimation(
  options: StaggeredAnimationOptions = {}
): StaggeredAnimationReturn {
  const { groupThreshold = 50, staggerAmount = 0.1 } = options;

  const ref = useRef<HTMLElement | null>(null);
  const staggerDelayRef = useRef<number>(0);
  const groupIdRef = useRef<string>("");
  const elementIdRef = useRef<string>("");

  const context = useContext(StaggerContext);

  const updatePosition = useCallback(() => {
    if (!ref.current || !context) return;

    const rect = ref.current.getBoundingClientRect();
    const scrollY = window.scrollY;
    const scrollX = window.scrollX;
    const absoluteY = rect.top + scrollY;
    const absoluteX = rect.left + scrollX;

    const elementId =
      elementIdRef.current || Math.random().toString(36).substr(2, 9);
    elementIdRef.current = elementId;

    context.updateElementPosition(
      elementId,
      absoluteX,
      absoluteY,
      groupThreshold,
      staggerAmount
    );

    // Get updated stagger info
    const staggerInfo = context.getElementStaggerInfo(elementId);
    if (staggerInfo) {
      staggerDelayRef.current = staggerInfo.staggerDelay;
      groupIdRef.current = staggerInfo.groupId;
    }
  }, [context, groupThreshold, staggerAmount]);

  useLayoutEffect(() => {
    if (!context) return;

    // Initial position update
    updatePosition();

    // Throttle updates using requestAnimationFrame
    let rafId: number | null = null;
    let isUpdateScheduled = false;

    const scheduleUpdate = () => {
      if (isUpdateScheduled) return;

      isUpdateScheduled = true;
      rafId = requestAnimationFrame(() => {
        updatePosition();
        isUpdateScheduled = false;
      });
    };

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);

      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }

      // Clean up element from context
      if (elementIdRef.current) {
        context.removeElement(elementIdRef.current);
      }
    };
  }, [updatePosition, context]);

  return {
    ref,
    staggerDelay: staggerDelayRef.current,
    groupId: groupIdRef.current,
  };
}
