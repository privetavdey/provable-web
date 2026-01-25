import { useEffect, useRef, useState } from "react";
import { Renderer, Texture } from "ogl";
import {
  getCanvasDimensions,
  setCanvasDimensions,
  getPerformanceSettings,
} from "./canvasUtils";

export default function useCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rendererRef = useRef<Renderer | null>(null);
  const [renderer, setRenderer] = useState<Renderer | null>(null);
  const [maskTexture, setMaskTexture] = useState<Texture | null>(null);
  const [isTextureLoaded, setIsTextureLoaded] = useState(false);

  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;

    const handleResize = () => {
      if (!canvasRef.current || !rendererRef.current) return;

      // Use window dimensions instead of canvas element dimensions for full viewport canvases
      const dimensions = getCanvasDimensions(null, true); // fallbackToWindow = true

      // Update canvas element dimensions and CSS styles
      setCanvasDimensions(canvasRef.current, dimensions);

      // Update renderer size
      rendererRef.current.setSize(
        dimensions.logicalWidth,
        dimensions.logicalHeight
      );
    };

    // Get initial dimensions and performance settings
    const dimensions = getCanvasDimensions(null, true); // Use window dimensions for full viewport canvas
    const performanceSettings = getPerformanceSettings();

    // Set canvas element dimensions and CSS styles before initializing renderer
    setCanvasDimensions(canvas, dimensions);

    // Initialize renderer with proper size and performance-optimized DPR
    const gl = new Renderer({
      canvas,
      width: dimensions.logicalWidth,
      height: dimensions.logicalHeight,
      dpr: performanceSettings.dpr,
      alpha: true,
    });

    rendererRef.current = gl;
    setRenderer(gl);

    // Load mask texture with smooth filtering
    const texture = new Texture(gl.gl, {
      generateMipmaps: true,
      minFilter: gl.gl.LINEAR_MIPMAP_LINEAR,
      magFilter: gl.gl.LINEAR,
      wrapS: gl.gl.CLAMP_TO_EDGE,
      wrapT: gl.gl.CLAMP_TO_EDGE,
    });

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      texture.image = img;
      setMaskTexture(texture);
      setIsTextureLoaded(true);
    };
    img.onerror = (error) => {
      console.error("Failed to load mask texture:", error);
    };
    img.src = "/webgl/mask.jpg";

    // Simple window resize listener
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      rendererRef.current = null;
    };
  }, []);

  return {
    renderer,
    canvasRef,
    gl: renderer?.gl,
    maskTexture,
    isTextureLoaded,
  };
}
