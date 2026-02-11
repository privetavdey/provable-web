"use client";

import { useRef, useCallback, useEffect, useMemo } from "react";
import { useGSAP } from "@lib/gsap";
import { useIntersection } from "../hooks";
import { useStaggeredAnimation } from "./useStaggeredAnimation";
import { useAnimationStore } from "@/stores/animationStore";

interface IntersectionOptions {
	threshold?: number | number[];
	rootMargin?: string;
	triggerOnce?: boolean;
}

interface BaseAnimationOptions {
	intersection?: IntersectionOptions;
	stagger?: {
		enabled?: boolean;
		groupThreshold?: number;
		staggerAmount?: number;
	};
}

export function useBaseAnimation(
	options: BaseAnimationOptions = {},
	callbacks: {
		onEnter: (element: Element, staggerDelay?: number) => void;
		onExit: (element: Element) => void;
		onInitialSetup?: (element: Element) => void;
		onCleanup?: (element: Element) => void;
	},
) {
	const {
		intersection: intersectionOptions = {
			threshold: 0.01,
			rootMargin: "0px",
			triggerOnce: false,
		},
		stagger: staggerOptions = {
			enabled: false,
			groupThreshold: 50,
			staggerAmount: 0.1,
		},
	} = options;

	const { onEnter, onExit, onInitialSetup, onCleanup } = callbacks;

	// Store callbacks in refs to prevent re-running useGSAP and recreating intersection callback
	const onEnterRef = useRef(onEnter);
	const onExitRef = useRef(onExit);
	const onInitialSetupRef = useRef(onInitialSetup);
	const onCleanupRef = useRef(onCleanup);

	// Update refs in a single useEffect
	useEffect(() => {
		onEnterRef.current = onEnter;
		onExitRef.current = onExit;
		onInitialSetupRef.current = onInitialSetup;
		onCleanupRef.current = onCleanup;
	});

	// Only use stagger animation if explicitly enabled
	const staggerEnabled = staggerOptions.enabled === true;
	const staggerConfig = useMemo(
		() =>
			staggerEnabled
				? {
						groupThreshold: staggerOptions.groupThreshold,
						staggerAmount: staggerOptions.staggerAmount,
					}
				: undefined,
		[
			staggerEnabled,
			staggerOptions.groupThreshold,
			staggerOptions.staggerAmount,
		],
	);

	const staggerRef = useStaggeredAnimation(staggerConfig);

	const introAnimationComplete = useAnimationStore(
		(state) => state.introAnimationComplete,
	);

	// Memoize intersection callback to prevent observer recreation
	// biome-ignore lint/correctness/useExhaustiveDependencies: ref.current is a ref value, not a dependency
	const intersectionCallback = useCallback(
		(inView: boolean) => {
			if (!ref.current || !introAnimationComplete) return;

			if (inView) {
				const staggerDelay = staggerEnabled ? staggerRef.staggerDelay : 0;
				onEnterRef.current(ref.current, staggerDelay);
			} else {
				onExitRef.current(ref.current);
			}
		},
		[introAnimationComplete, staggerEnabled, staggerRef.staggerDelay],
	);

	// Use intersection observer
	const { ref, inView } = useIntersection(
		intersectionCallback,
		intersectionOptions,
	);

	// Handle the case where introAnimationComplete becomes true and element is already in view
	// biome-ignore lint/correctness/useExhaustiveDependencies: ref.current is a ref value, not a dependency
	useEffect(() => {
		if (introAnimationComplete && inView && ref.current) {
			const staggerDelay = staggerEnabled ? staggerRef.staggerDelay : 0;
			onEnterRef.current(ref.current, staggerDelay);
		}
	}, [introAnimationComplete, inView, staggerEnabled, staggerRef.staggerDelay]);

	// Combine refs if stagger is enabled
	const combinedRef = useCallback(
		(element: HTMLElement | null) => {
			if (element) {
				// Set both refs to the same element
				(ref as React.MutableRefObject<Element | null>).current = element;
				if (staggerOptions.enabled) {
					(staggerRef.ref as React.MutableRefObject<Element | null>).current =
						element;
				}
			}
		},
		[ref, staggerRef.ref, staggerOptions.enabled],
	);

	useGSAP(() => {
		if (!ref.current) return;

		// Call initial setup if provided
		if (onInitialSetupRef.current) {
			onInitialSetupRef.current(ref.current);
		}

		return () => {
			// Call cleanup if provided
			if (onCleanupRef.current && ref.current) {
				onCleanupRef.current(ref.current);
			}
		};
	}, [ref]);

	return { ref: staggerOptions.enabled ? combinedRef : ref };
}
