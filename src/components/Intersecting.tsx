"use client";

import { useIntersection } from "@/lib/hooks/useIntersection";

export default function Intersecting({
  children,
}: {
  children: React.ReactNode;
}) {
  const { ref } = useIntersection((inView) => {
    // console.log("inView", inView);
  });

  return <div ref={ref as React.RefObject<HTMLDivElement>}>{children}</div>;
}
