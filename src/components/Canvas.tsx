"use client";

import useCanvas from "@/lib/webgl/useCanvas";
import TriangleScene from "@/lib/webgl/TriangleScene";
import { useIntersectionState } from "@/lib/hooks/useIntersection";

export default function Canvas() {
  const { renderer, canvasRef, gl, maskTexture, isTextureLoaded } = useCanvas();

  const { ref: intersectionRef, inView } = useIntersectionState({
    threshold: 0,
    rootMargin: "200px",
  });

  return (
    <div
      ref={intersectionRef as React.RefObject<HTMLDivElement>}
      className="w-[100vw] h-[100vh] left-0 top-0 absolute outline-1"
      style={{
        pointerEvents: "none",
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          display: "block",
          width: "100vw",
          height: "100%",
          position: "absolute",
          top: 0,
          left: 0,
          pointerEvents: "none",
        }}
      >
        <TriangleScene
          renderer={renderer}
          gl={gl}
          maskTexture={maskTexture}
          isTextureLoaded={isTextureLoaded}
          inView={inView}
        />
      </canvas>
    </div>
  );
}
