import { useCallback, useEffect, useRef } from "react";
import { lerp } from "@/utils/math";
import Tempus from "tempus";
import useResize from "./useResize";

export interface MousePosition {
	x: number;
	y: number;
	lerpedX: number;
	lerpedY: number;
	normalizedX: number;
	normalizedY: number;
	velocityX: number;
	velocityY: number;
}

interface UseMousePositionOptions {
	lerpFactor?: number;
}

export const useMousePosition = (
	callback: (position: MousePosition) => void,
	options: UseMousePositionOptions = {},
) => {
	const { lerpFactor = 0.0935 } = options;
	const ref = useRef<HTMLElement | null>(null);
	const rectRef = useRef<DOMRect | null>(null);

	const positionRef = useRef({
		x: 0,
		y: 0,
		lerpedX: 0,
		lerpedY: 0,
		prevX: 0,
		prevY: 0,
		velocityX: 0,
		velocityY: 0,
	});

	const updateRect = useCallback(() => {
		const element = ref.current;
		if (!element) return;

		rectRef.current = element.getBoundingClientRect();
	}, []);

	useResize(updateRect);

	useEffect(() => {
		const element = ref.current;
		if (!element) return;

		updateRect();

		const handleMouseMove = (e: MouseEvent) => {
			const rect = element.getBoundingClientRect();

			positionRef.current.prevX = positionRef.current.x;
			positionRef.current.prevY = positionRef.current.y;

			// Get mouse position relative to the element
			positionRef.current.x = e.clientX - rect.left;
			positionRef.current.y = e.clientY - rect.top;

			positionRef.current.velocityX =
				positionRef.current.x - positionRef.current.prevX;
			positionRef.current.velocityY =
				positionRef.current.y - positionRef.current.prevY;
		};

		const animate = (_time: DOMHighResTimeStamp) => {
			const pos = positionRef.current;

			// Lerp the position for smooth animation
			pos.lerpedX = lerp(pos.lerpedX, pos.x, lerpFactor);
			pos.lerpedY = lerp(pos.lerpedY, pos.y, lerpFactor);

			const rect = rectRef.current;
			if (!rect) return;

			const width = rect.width;
			const height = rect.height;

			// Normalize coordinates from -1 to 1
			const normalizedX = (pos.lerpedX / width) * 2 - 1;
			const normalizedY = (pos.lerpedY / height) * 2 - 1;

			callback({
				x: pos.x,
				y: pos.y,
				lerpedX: pos.lerpedX,
				lerpedY: pos.lerpedY,
				normalizedX,
				normalizedY,
				velocityX: pos.velocityX,
				velocityY: pos.velocityY,
			});
		};

		Tempus.add(animate);

		element.addEventListener("mousemove", handleMouseMove);

		return () => {
			element.removeEventListener("mousemove", handleMouseMove);
		};
	}, [callback, lerpFactor, updateRect]);

	return { ref };
};
