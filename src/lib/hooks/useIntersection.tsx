"use client";

import { useEffect, useRef, useState, type RefObject } from "react";

interface UseIntersectionOptions {
  threshold?: number | number[];
  root?: Element | null;
  rootMargin?: string;
  triggerOnce?: boolean;
}

interface UseIntersectionReturn {
  ref: RefObject<Element | null>;
  inView: boolean;
}

export function useIntersection(
  callback: (inView: boolean) => void,
  options: UseIntersectionOptions = {}
): UseIntersectionReturn {
  const {
    threshold = 0,
    root = null,
    rootMargin = "0px",
    triggerOnce = false,
  } = options;

  const ref = useRef<Element | null>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const inViewRef = useRef<boolean>(false);
  const callbackRef = useRef(callback);
  const hasTriggeredRef = useRef<boolean>(false);

  // Keep callback ref up to date
  useEffect(() => {
    callbackRef.current = callback;
  });

  useEffect(() => {
    const element = ref.current;

    if (!element) return;

    // Clean up previous observer
    if (observerRef.current) {
      observerRef.current.disconnect();
    }

    // Create new observer
    observerRef.current = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        const isInView = entry.isIntersecting;

        // Update the inView state
        inViewRef.current = isInView;

        // Trigger callback
        callbackRef.current(isInView);

        // Disconnect if triggerOnce is true and element is in view
        if (triggerOnce && isInView && observerRef.current) {
          hasTriggeredRef.current = true;
          observerRef.current.disconnect();
        }
      },
      {
        threshold,
        root,
        rootMargin,
      }
    );

    // Start observing
    observerRef.current.observe(element);

    // Cleanup function
    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [threshold, root, rootMargin, triggerOnce]);

  return {
    ref,
    inView: inViewRef.current,
  };
}

// Alternative hook that returns just the ref and inView state without callback
export function useIntersectionState(
  options: UseIntersectionOptions = {}
): UseIntersectionReturn & { setInView: (inView: boolean) => void } {
  const [inView, setInView] = useState<boolean>(false);

  const { ref } = useIntersection(setInView, options);

  return {
    ref,
    inView,
    setInView,
  };
}
