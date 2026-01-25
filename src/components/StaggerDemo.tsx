"use client";

import { useAnimateAlpha } from "@/lib/animation";

export default function StaggerDemo() {
  // Example of using stagger animations with Y-based grouping and X-based staggering
  // Using a small threshold (50px) to group elements on the same horizontal line
  const { ref: ref1 } = useAnimateAlpha({
    stagger: {
      enabled: true,
      groupThreshold: 50, // Group elements within 50px vertically (same horizontal line)
      staggerAmount: 0.15, // 0.15s delay between each element (left to right)
    },
    animation: {
      delay: 0.2, // Base delay, stagger will be added on top
    },
  });

  const { ref: ref2 } = useAnimateAlpha({
    stagger: {
      enabled: true,
      groupThreshold: 50, // Same threshold - will group with ref3 and ref4 if on same line
      staggerAmount: 0.15,
    },
    animation: {
      delay: 0.2,
    },
  });

  const { ref: ref3 } = useAnimateAlpha({
    stagger: {
      enabled: true,
      groupThreshold: 50,
      staggerAmount: 0.15,
    },
    animation: {
      delay: 0.2,
    },
  });

  const { ref: ref4 } = useAnimateAlpha({
    stagger: {
      enabled: true,
      groupThreshold: 50,
      staggerAmount: 0.15,
    },
    animation: {
      delay: 0.2,
    },
  });

  const { ref: ref5 } = useAnimateAlpha({
    stagger: {
      enabled: true,
      groupThreshold: 50,
      staggerAmount: 0.15,
    },
    animation: {
      delay: 0.2,
    },
  });

  const { ref: ref6 } = useAnimateAlpha({
    stagger: {
      enabled: true,
      groupThreshold: 50,
      staggerAmount: 0.15,
    },
    animation: {
      delay: 0.2,
    },
  });

  return (
    <div className="space-y-20">
      <div className="space-y-4">
        <h2 className="text-2xl font-bold">Single Element</h2>
        <p className="text-gray-600">
          This element is in its own group and will animate with just the base
          delay
        </p>

        <div
          ref={ref1 as React.RefObject<HTMLDivElement>}
          className="p-8 bg-blue-100 rounded-lg"
        >
          <h3 className="text-xl font-bold">First Row</h3>
          <p>Base delay: 0.2s, Stagger delay: 0.0s (only element in group)</p>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-bold">
          Same Horizontal Line - 3 Elements
        </h2>
        <p className="text-gray-600">
          These elements are on the same Y level (within 50px) and will stagger
          from left to right based on X position. Watch them animate in
          sequence!
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div
            ref={ref2 as React.RefObject<HTMLDivElement>}
            className="p-6 bg-green-100 rounded-lg"
          >
            <h3 className="text-lg font-bold">Left</h3>
            <p className="text-sm">Base: 0.2s + Stagger: 0.0s = 0.2s</p>
          </div>

          <div
            ref={ref3 as React.RefObject<HTMLDivElement>}
            className="p-6 bg-yellow-100 rounded-lg"
          >
            <h3 className="text-lg font-bold">Center</h3>
            <p className="text-sm">Base: 0.2s + Stagger: 0.15s = 0.35s</p>
          </div>

          <div
            ref={ref4 as React.RefObject<HTMLDivElement>}
            className="p-6 bg-orange-100 rounded-lg"
          >
            <h3 className="text-lg font-bold">Right</h3>
            <p className="text-sm">Base: 0.2s + Stagger: 0.30s = 0.5s</p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-bold">
          Another Horizontal Line - 2 Elements
        </h2>
        <p className="text-gray-600">
          These form a separate group (different Y position, more than 50px away
          from previous row). They also stagger left to right within their
          group.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div
            ref={ref5 as React.RefObject<HTMLDivElement>}
            className="p-6 bg-purple-100 rounded-lg"
          >
            <h3 className="text-lg font-bold">Left</h3>
            <p className="text-sm">
              Base: 0.2s + Stagger: 0.0s = 0.2s (first in group)
            </p>
          </div>

          <div
            ref={ref6 as React.RefObject<HTMLDivElement>}
            className="p-6 bg-pink-100 rounded-lg"
          >
            <h3 className="text-lg font-bold">Right</h3>
            <p className="text-sm">Base: 0.2s + Stagger: 0.15s = 0.35s</p>
          </div>
        </div>
      </div>
    </div>
  );
}
