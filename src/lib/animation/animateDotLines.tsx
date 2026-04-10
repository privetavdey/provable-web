"use client";

import gsap from "@lib/gsap";
import { useBaseAnimation } from "./useBaseAnimation";

interface AnimateDotLinesOptions {
	animation?: {
		duration?: number;
		ease?: string;
		delay?: number;
	};
	intersection?: {
		threshold?: number | number[];
		rootMargin?: string;
		triggerOnce?: boolean;
	};
	stagger?: {
		enabled?: boolean;
		groupThreshold?: number;
		staggerAmount?: number;
	};
	onPositionUpdate?: (x: number) => void;
}

export function useAnimateDotLines(options: AnimateDotLinesOptions = {}) {
	const {
		animation: animationOptions = {
			duration: 12,
			ease: "linear",
			delay: 0,
		},
		intersection: intersectionOptions = {
			threshold: 0.01,
			rootMargin: "0px",
			triggerOnce: false,
		},
		stagger: staggerOptions = {
			enabled: false,
			groupThreshold: 500,
			staggerAmount: 0.1,
		},
		onPositionUpdate,
	} = options;

	const { ref } = useBaseAnimation(
		{ intersection: intersectionOptions, stagger: staggerOptions },
		{
			onEnter: (element, staggerDelay = 0) => {
				// Kill any existing tween to prevent double-firing restart
				gsap.killTweensOf(element);
				// Animate the element itself from left to right, repeating infinitely
				const parentWidth = element.parentElement?.clientWidth || 0;
				gsap.fromTo(
					element,
					{
						x: 0,
					},
					{
						x: parentWidth,
						duration: animationOptions.duration,
						ease: animationOptions.ease,
						delay: (animationOptions.delay || 0) + staggerDelay,
						repeat: -1,
						repeatDelay: 0.2,
						onUpdate: onPositionUpdate
							? () => {
									const currentX = gsap.getProperty(element, "x") as number;
									onPositionUpdate(currentX);
								}
							: undefined,
					},
				);
			},
			onExit: (element) => {
				gsap.killTweensOf(element);
				gsap.set(element, {
					x: 0,
				});
			},
			onInitialSetup: (element) => {
				// Set initial state - start from left
				gsap.set(element, {
					x: 0,
				});
			},
			onCleanup: (element) => {
				gsap.killTweensOf(element);
			},
		},
	);

	return { ref };
}
