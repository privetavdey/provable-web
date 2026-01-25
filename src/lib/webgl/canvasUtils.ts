/**
 * Utility functions for canvas resizing and device pixel ratio handling
 */

export interface CanvasDimensions {
  width: number;
  height: number;
  dpr: number;
  logicalWidth: number;
  logicalHeight: number;
}

/**
 * Get consistent device pixel ratio across all devices
 * Caps at 2 for performance while maintaining quality on high-DPI displays
 */
export const getDevicePixelRatio = (): number => {
  if (typeof window === "undefined") return 1;
  return Math.min(window.devicePixelRatio || 1, 2);
};

/**
 * Calculate canvas dimensions from a container element or window
 */
export const getCanvasDimensions = (
  element?: HTMLElement | null,
  fallbackToWindow = true
): CanvasDimensions => {
  let width: number;
  let height: number;

  if (element) {
    const rect = element.getBoundingClientRect();
    // Ensure we have valid dimensions, fallback to computed styles if rect is empty
    if (rect.width === 0 || rect.height === 0) {
      const computedStyle = window.getComputedStyle(element);
      width = parseFloat(computedStyle.width) || 0;
      height = parseFloat(computedStyle.height) || 0;
    } else {
      width = rect.width;
      height = rect.height;
    }
  } else if (fallbackToWindow && typeof window !== "undefined") {
    width = window.innerWidth;
    height = window.innerHeight;
  } else {
    width = 0;
    height = 0;
  }

  // Ensure minimum dimensions to prevent canvas creation issues
  width = Math.max(width, 1);
  height = Math.max(height, 1);

  const dpr = getDevicePixelRatio();

  return {
    width: width * dpr,
    height: height * dpr,
    dpr,
    logicalWidth: width,
    logicalHeight: height,
  };
};

/**
 * Apply dimensions to a canvas element with proper CSS styling
 */
export const setCanvasDimensions = (
  canvas: HTMLCanvasElement,
  dimensions: CanvasDimensions
): void => {
  // Set internal canvas dimensions (for rendering)
  canvas.width = dimensions.width;
  canvas.height = dimensions.height;

  // Set CSS dimensions (for display) with explicit positioning
  canvas.style.width = `${dimensions.logicalWidth}px`;
  canvas.style.height = `${dimensions.logicalHeight}px`;

  // Ensure canvas doesn't have any default margins or padding
  canvas.style.margin = "0";
  canvas.style.padding = "0";
  canvas.style.border = "none";
  canvas.style.outline = "none";

  // Ensure proper display and positioning
  canvas.style.display = "block";
  canvas.style.position = "absolute";
  canvas.style.top = "0";
  canvas.style.left = "0";
};

/**
 * Check if the current device is mobile based on screen width
 */
export const isMobileDevice = (): boolean => {
  if (typeof window === "undefined") return false;
  return window.innerWidth < 768;
};

/**
 * Check if the current device has a high DPI display
 */
export const isHighDPIDevice = (): boolean => {
  if (typeof window === "undefined") return false;
  return window.devicePixelRatio > 1.5;
};

/**
 * Get optimal performance settings based on device capabilities
 */
export const getPerformanceSettings = () => {
  const isMobile = isMobileDevice();
  const isHighDPI = isHighDPIDevice();

  return {
    // Reduce DPR on mobile for better performance
    dpr: isMobile
      ? Math.min(getDevicePixelRatio(), 1.5)
      : getDevicePixelRatio(),
    // Use lower quality settings on mobile
    quality: isMobile ? 0.8 : 1.0,
    // Adjust animation frame rate
    targetFPS: isMobile ? 30 : 60,
  };
};
