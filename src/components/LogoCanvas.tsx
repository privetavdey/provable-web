"use client";

import { useEffect, useRef, useState } from "react";
import { useIntersectionState } from "@/lib/hooks/useIntersection";
import { useAnimationStore } from "@/stores/animationStore";
import { useAnimateAlpha } from "@/lib/animation/animateAlpha";
import {
  getCanvasDimensions,
  setCanvasDimensions,
  getPerformanceSettings,
} from "@/lib/webgl/canvasUtils";

interface LogoCanvasProps {
  onMouseMove?: (normalizedX: number, normalizedY: number) => void;
  lerpFactor?: number;
}

export default function LogoCanvas({
  onMouseMove,
  lerpFactor = 0.09,
}: LogoCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const introAnimationComplete = useAnimationStore(
    (state) => state.introAnimationComplete
  );

  const { ref: intersectionRef, inView } = useIntersectionState({
    threshold: 0,
    rootMargin: "200px",
  });

  const baseImageRef = useRef<HTMLImageElement | null>(null);
  const glowingImageRef = useRef<HTMLImageElement | null>(null);
  const baseCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const glowingCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const maskCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const mousePos = useRef({ x: 0.5, y: 0.5 });
  const currentPos = useRef({ x: 0.5, y: 0.5 });
  const animationFrameRef = useRef<number | undefined>(undefined);
  const lastRenderTime = useRef(0);

  // Add alpha animation with slower, more gradual fade-in
  const { ref: alphaRef } = useAnimateAlpha({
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

  useEffect(() => {
    // Load images
    const baseImage = new Image();
    const glowingImage = new Image();

    let loadedCount = 0;
    const onLoad = () => {
      loadedCount++;
      if (loadedCount === 2) {
        baseImageRef.current = baseImage;
        glowingImageRef.current = glowingImage;
        setImagesLoaded(true);
      }
    };

    baseImage.onload = onLoad;
    glowingImage.onload = onLoad;
    baseImage.src = "/branding/logo_full.svg";
    glowingImage.src = "/branding/logo_full_glowing.svg";

    return () => {
      baseImage.onload = null;
      glowingImage.onload = null;
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;

    if (
      !canvas ||
      !container ||
      !imagesLoaded ||
      !inView ||
      !introAnimationComplete
    )
      return;

    const ctx = canvas.getContext("2d", {
      alpha: true,
      desynchronized: true, // Hint for better performance
    });
    if (!ctx) return;

    // Get performance settings for consistent DPR handling
    const performanceSettings = getPerformanceSettings();

    // Set up canvas size and pre-render images
    const setupCanvas = () => {
      if (!container || !canvas) return;

      const dimensions = getCanvasDimensions(container);

      // Update canvas element dimensions and CSS styles
      setCanvasDimensions(canvas, dimensions);

      // Reset transform and apply DPR scaling
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dimensions.dpr, dimensions.dpr);

      // Pre-render base logo to off-screen canvas
      if (!baseCanvasRef.current) {
        baseCanvasRef.current = document.createElement("canvas");
      }
      setCanvasDimensions(baseCanvasRef.current, dimensions);
      const baseCtx = baseCanvasRef.current.getContext("2d");
      if (baseCtx && baseImageRef.current) {
        baseCtx.clearRect(0, 0, dimensions.width, dimensions.height);
        baseCtx.setTransform(1, 0, 0, 1, 0, 0);
        baseCtx.scale(dimensions.dpr, dimensions.dpr);
        baseCtx.drawImage(
          baseImageRef.current,
          0,
          0,
          dimensions.logicalWidth,
          dimensions.logicalHeight
        );
      }

      // Pre-render glowing logo to off-screen canvas
      if (!glowingCanvasRef.current) {
        glowingCanvasRef.current = document.createElement("canvas");
      }
      setCanvasDimensions(glowingCanvasRef.current, dimensions);
      const glowingCtx = glowingCanvasRef.current.getContext("2d");
      if (glowingCtx && glowingImageRef.current) {
        glowingCtx.clearRect(0, 0, dimensions.width, dimensions.height);
        glowingCtx.setTransform(1, 0, 0, 1, 0, 0);
        glowingCtx.scale(dimensions.dpr, dimensions.dpr);
        glowingCtx.drawImage(
          glowingImageRef.current,
          0,
          0,
          dimensions.logicalWidth,
          dimensions.logicalHeight
        );
      }

      // Create mask canvas once
      if (!maskCanvasRef.current) {
        maskCanvasRef.current = document.createElement("canvas");
      }
      setCanvasDimensions(maskCanvasRef.current, dimensions);
    };

    setupCanvas();
    window.addEventListener("resize", setupCanvas);

    // Mouse move handler - listen on window to ensure we always get events
    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();

      // Calculate position relative to container (not clamped)
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;

      // Update position without clamping - allow mask to move outside bounds
      mousePos.current = {
        x: x,
        y: y,
      };

      if (onMouseMove) {
        const normalizedX = (x - 0.5) * 2;
        const normalizedY = (y - 0.5) * 2;
        onMouseMove(normalizedX, normalizedY);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);

    // Animation loop with performance optimizations
    const animate = (timestamp: number) => {
      if (
        !baseCanvasRef.current ||
        !glowingCanvasRef.current ||
        !maskCanvasRef.current
      ) {
        animationFrameRef.current = requestAnimationFrame(animate);
        return;
      }

      // Skip rendering when not in view, but keep the loop running
      if (!inView) {
        animationFrameRef.current = requestAnimationFrame(animate);
        return;
      }

      // Throttle to ~120fps max (skip if less than 8ms since last frame)
      if (timestamp - lastRenderTime.current < 8) {
        animationFrameRef.current = requestAnimationFrame(animate);
        return;
      }
      lastRenderTime.current = timestamp;

      const dimensions = getCanvasDimensions(container);

      // Lerp current position towards mouse position
      currentPos.current.x +=
        (mousePos.current.x - currentPos.current.x) * lerpFactor;
      currentPos.current.y +=
        (mousePos.current.y - currentPos.current.y) * lerpFactor;

      // Calculate pulse effect (oscillates between 0 and 1)
      const elapsed = timestamp / 1000;
      const pulseValue = (Math.sin(elapsed * Math.PI) + 1) / 2; // 2s cycle, 0 to 1

      // Clear canvas with transparent background
      ctx.clearRect(0, 0, dimensions.logicalWidth, dimensions.logicalHeight);

      // Draw base logo from pre-rendered canvas
      ctx.drawImage(
        baseCanvasRef.current,
        0,
        0,
        dimensions.logicalWidth,
        dimensions.logicalHeight
      );

      // Create circular gradient mask for glowing logo
      const maskX = currentPos.current.x * dimensions.logicalWidth;
      const maskY = currentPos.current.y * dimensions.logicalHeight;
      const maskSize = 50 * 16; // 50rem converted to pixels (assuming 16px = 1rem)
      const pulseOffset = pulseValue * 20; // Add pulse to size

      // Reuse mask canvas
      const maskCanvas = maskCanvasRef.current;
      const maskCtx = maskCanvas.getContext("2d");

      if (maskCtx) {
        // Clear mask canvas
        maskCtx.clearRect(0, 0, maskCanvas.width, maskCanvas.height);
        maskCtx.setTransform(1, 0, 0, 1, 0, 0);

        // Draw the glowing logo to mask canvas at full size
        maskCtx.drawImage(
          glowingCanvasRef.current,
          0,
          0,
          maskCanvas.width,
          maskCanvas.height
        );

        // Create circular gradient for mask (in device pixels)
        const gradient = maskCtx.createRadialGradient(
          maskX * dimensions.dpr,
          maskY * dimensions.dpr,
          0,
          maskX * dimensions.dpr,
          maskY * dimensions.dpr,
          (maskSize + pulseOffset) * dimensions.dpr
        );

        // Gradient stops matching CSS: start at 20%, end at 90%
        gradient.addColorStop(0, "rgba(255, 255, 255, 1)");
        gradient.addColorStop(0.2, "rgba(255, 255, 255, 1)");
        gradient.addColorStop(0.9, "rgba(255, 255, 255, 0)");
        gradient.addColorStop(1, "rgba(255, 255, 255, 0)");

        // Apply mask using destination-in
        maskCtx.globalCompositeOperation = "destination-in";
        maskCtx.fillStyle = gradient;
        maskCtx.fillRect(0, 0, maskCanvas.width, maskCanvas.height);

        // Reset composite mode
        maskCtx.globalCompositeOperation = "source-over";

        // Draw the masked glowing logo on main canvas
        ctx.drawImage(
          maskCanvas,
          0,
          0,
          dimensions.logicalWidth,
          dimensions.logicalHeight
        );
      }

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animationFrameRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("resize", setupCanvas);
      window.removeEventListener("mousemove", handleMouseMove);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [imagesLoaded, lerpFactor, onMouseMove, inView, introAnimationComplete]);

  // Callback ref to combine all refs
  const setRefs = (element: HTMLDivElement | null) => {
    containerRef.current = element;
    (intersectionRef as React.MutableRefObject<Element | null>).current =
      element;
    (alphaRef as React.MutableRefObject<Element | null>).current = element;
  };

  return (
    <div
      ref={setRefs}
      className="w-full relative"
      style={{ aspectRatio: "1600/301" }}
    >
      {/* Fallback image while canvas is loading, not in view, or intro animation not complete */}
      {(!imagesLoaded || !inView || !introAnimationComplete) && (
        <img
          src="/branding/logo_full.svg"
          alt="Logo"
          className="w-full h-full absolute inset-0"
        />
      )}
      <canvas
        ref={canvasRef}
        className="w-full h-full absolute inset-0"
        style={{
          opacity: imagesLoaded && inView && introAnimationComplete ? 1 : 0,
        }}
      />
    </div>
  );
}
