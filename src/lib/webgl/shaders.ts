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
  uniform float uMaskBlur;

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

        // Multi-sample blur on mask texture for soft edges
        float b = uMaskBlur * 0.06;
        float totalMask = 0.0;
        // Center sample (weight 4)
        vec4 c0 = texture2D(uMaskTexture, texCoord);
        totalMask += 4.0 * (c0.r + c0.g + c0.b) / 3.0;
        // Cardinal samples (weight 2 each)
        vec4 c1 = texture2D(uMaskTexture, texCoord + vec2(b, 0.0));
        vec4 c2 = texture2D(uMaskTexture, texCoord + vec2(-b, 0.0));
        vec4 c3 = texture2D(uMaskTexture, texCoord + vec2(0.0, b));
        vec4 c4 = texture2D(uMaskTexture, texCoord + vec2(0.0, -b));
        totalMask += 2.0 * ((c1.r + c1.g + c1.b) + (c2.r + c2.g + c2.b) + (c3.r + c3.g + c3.b) + (c4.r + c4.g + c4.b)) / 3.0;
        // Diagonal samples (weight 1 each)
        vec4 c5 = texture2D(uMaskTexture, texCoord + vec2(b, b));
        vec4 c6 = texture2D(uMaskTexture, texCoord + vec2(-b, b));
        vec4 c7 = texture2D(uMaskTexture, texCoord + vec2(b, -b));
        vec4 c8 = texture2D(uMaskTexture, texCoord + vec2(-b, -b));
        totalMask += ((c5.r + c5.g + c5.b) + (c6.r + c6.g + c6.b) + (c7.r + c7.g + c7.b) + (c8.r + c8.g + c8.b)) / 3.0;
        float maskValue = totalMask / 16.0;

        float maskedAlpha = 1.0 - maskValue;

        // Feather the edges — wider feather when blurred
        float edgeFeather = 0.01 + uMaskBlur * 0.15;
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
