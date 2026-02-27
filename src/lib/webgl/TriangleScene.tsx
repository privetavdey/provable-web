import { useEffect, useRef } from "react";
import {
	type Renderer,
	Program,
	Color,
	Mesh,
	Triangle,
	type OGLRenderingContext,
	Texture,
} from "ogl";
import Tempus from "tempus";
import { triangleVertex, triangleFragment } from "./shaders";

interface TriangleSceneProps {
	renderer: Renderer | null;
	gl: OGLRenderingContext | undefined;
	maskTexture?: Texture | null;
	isTextureLoaded?: boolean;
	priority?: number;
	inView?: boolean;
}

export default function TriangleScene({
	renderer,
	gl,
	maskTexture = null,
	isTextureLoaded = false,
	priority = 0,
	inView = true,
}: TriangleSceneProps) {
	const meshRef = useRef<Mesh | null>(null);
	const programRef = useRef<Program | null>(null);
	const scaleRef = useRef({ value: 4.5 });
	const offsetYRef = useRef({ value: 0.0 });
	const fadeRef = useRef({ value: 0.0 });

	useEffect(() => {
		if (!renderer || !gl) return;

		// Set clear color to the darkest purple for seamless gradient (lighter)
		gl.clearColor(0.35, 0.2, 1.0, 1.0);

		//         position                uv
		//      (-1, 3)                  (0, 2)
		//         |\                      |\
		//         |__\(1, 1)              |__\(1, 1)
		//         |__|_\                  |__|_\
		//   (-1, -1)   (3, -1)        (0, 0)   (2, 0)

		const geometry = new Triangle(gl);

		// Create a fallback 1x1 texture if mask isn't loaded yet
		const fallbackTexture = new Texture(gl);
		const canvas = document.createElement("canvas");
		canvas.width = 1;
		canvas.height = 1;
		fallbackTexture.image = canvas;

		const program = new Program(gl, {
			vertex: triangleVertex,
			fragment: triangleFragment,
			uniforms: {
				uTime: { value: 0 },
				uColor: { value: new Color(0.3, 0.2, 0.5) },
				uMaskTexture: { value: maskTexture || fallbackTexture },
				uTextureLoaded: { value: isTextureLoaded ? 1.0 : 0.0 },
				uResolution: { value: [renderer.width, renderer.height] },
				uMaskScale: { value: 4.5 },
				uMaskOffsetY: { value: 0.0 },
				uMaskFade: { value: 0.0 },
			},
		});

		const mesh = new Mesh(gl, { geometry, program });

		meshRef.current = mesh;
		programRef.current = program;

		const unsubscribe = Tempus.add(
			(time: number) => {
				if (!renderer || !programRef.current || !meshRef.current || !inView)
					return;

				programRef.current.uniforms.uTime.value = time * 0.0015;
				programRef.current.uniforms.uResolution.value = [
					renderer.width,
					renderer.height,
				];
				programRef.current.uniforms.uTextureLoaded.value = isTextureLoaded
					? 1.0
					: 0.0;
				programRef.current.uniforms.uMaskScale.value = scaleRef.current.value;
				programRef.current.uniforms.uMaskOffsetY.value =
					offsetYRef.current.value;
				programRef.current.uniforms.uMaskFade.value = fadeRef.current.value;

				// Update texture when it loads
				if (maskTexture) {
					programRef.current.uniforms.uMaskTexture.value = maskTexture;
				}

				renderer.render({ scene: meshRef.current });
			},
			{ priority },
		);

		return () => {
			unsubscribe?.();
		};
	}, [renderer, gl, maskTexture, isTextureLoaded, priority, inView]);

	return null;
}
