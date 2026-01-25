import { simplexNoise2D, filmGrain } from "./utils.shaders";

export const triangleVertex = /* glsl */ `
  attribute vec2 uv;
  attribute vec2 position;

  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = vec4(position, 0, 1);
  }
`;

export const triangleFragment = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform vec3 uColor;
  uniform sampler2D uMaskTexture;
  uniform float uTextureLoaded;
  uniform vec2 uResolution;
  uniform float uMaskScale;
  uniform float uMaskOffsetY;
  uniform float uMaskFade;

  varying vec2 vUv;

  ${simplexNoise2D}
  ${filmGrain}

  void main() {
    // Three purple/magenta colors (lighter)
    vec3 color1 = vec3(0.35, 0.20, 1.0);    // Lighter #471CFF
    vec3 color2 = vec3(0.80, 0.20, 1.0);    // Lighter #BE19FF
    vec3 color3 = vec3(1.0, 0.25, 1.0);     // Lighter #F417FF

    // Create layered noise with different frequencies (less dense, faster)
    vec2 uv = vUv * 1.0;
    
    float noise1 = snoise(uv * 1.0 + uTime * 0.15);
    float noise2 = snoise(uv * 1.8 - uTime * 0.22);
    float noise3 = snoise(uv * 2.2 + vec2(uTime * 0.12, -uTime * 0.18));
    
    // Combine noises
    float combinedNoise = (noise1 + noise2 * 0.5 + noise3 * 0.3) / 1.8;
    combinedNoise = combinedNoise * 0.5 + 0.5; // Remap to 0-1
    
    // Create smooth gradient zones
    float zone1 = smoothstep(0.0, 0.4, combinedNoise);
    float zone2 = smoothstep(0.3, 0.7, combinedNoise);
    
    // Mix colors based on noise zones
    vec3 finalColor = mix(color1, color2, zone1);
    finalColor = mix(finalColor, color3, zone2);
    
    // Add film grain effect
    float grain = filmGrain(vUv * 2.0, uTime, 0.08);
    finalColor += grain - 0.04; // Subtract to center around 0
    
    float alpha = 1.0 - uMaskFade; // Fade to full opacity when mask fades out
    
    // Apply mask texture as alpha mask in center
    if (uTextureLoaded > 0.5 && uMaskFade > 0.0) {
      vec2 center = vec2(0.5, 0.5 + uMaskOffsetY); // Apply vertical offset
      float baseSize = 0.333; // 1/3 of height
      float squareSize = baseSize * uMaskScale; // Apply scale
      
      // Calculate aspect ratio
      float aspect = uResolution.x / uResolution.y;
      
      // Calculate position relative to center
      vec2 pos = vUv - center;
      
      // Adjust x coordinate for aspect ratio to make a perfect square
      pos.x *= aspect;
      
      // Check if we're inside the square (in both dimensions)
      if (abs(pos.x) < squareSize && abs(pos.y) < squareSize) {
        // Map position to texture coordinates (0-1)
        vec2 texCoord = (pos / squareSize) * 0.5 + 0.5;
        vec4 maskColor = texture2D(uMaskTexture, texCoord);
        
        // Use grayscale value as alpha
        // White (1.0) = transparent, Black (0.0) = opaque
        float maskValue = (maskColor.r + maskColor.g + maskColor.b) / 3.0;
        float maskedAlpha = 1.0 - maskValue; // Direct mapping to preserve gradient
        
        // Feather the edges of the square region to remove 1px line
        float edgeFeather = 0.01; // Soft feather distance
        float distX = abs(pos.x);
        float distY = abs(pos.y);
        float edgeFadeX = smoothstep(squareSize - edgeFeather, squareSize, distX);
        float edgeFadeY = smoothstep(squareSize - edgeFeather, squareSize, distY);
        float edgeFade = max(edgeFadeX, edgeFadeY);
        maskedAlpha *= (1.0 - edgeFade);
        
        // Blend between masked alpha and full opacity based on fade
        alpha = mix(1.0, maskedAlpha, uMaskFade);
      } else {
        // Outside mask bounds, blend to full opacity as fade decreases
        alpha = 1.0 - uMaskFade;
      }
    }
    
    gl_FragColor = vec4(finalColor, alpha);
  }
`;
