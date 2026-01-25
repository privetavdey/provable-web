// this works, it just uses react intersection observer that I know we don't want to use

// import { useLenis } from "lenis/react";
// import { type RefObject, useEffect, useRef, useState } from "react";
// import { useInView } from "react-intersection-observer";

// export default function useTrack(
// 	elementRef: RefObject<HTMLElement>,
// 	callback?: (progress: number) => void,
// ) {
// 	const [inView, setInView] = useState(false);

// 	const progressRef = useRef(0);
// 	const { ref: inViewRef } = useInView({
// 		threshold: 0,
// 		triggerOnce: false,
// 		onChange: setInView,
// 	});

// 	const updateProgress = () => {
// 		const element = elementRef.current;
// 		if (!element) return;

// 		const rect = element.getBoundingClientRect();
// 		const viewportHeight = window.innerHeight;

// 		const elementHeight = rect.height;
// 		const totalDistance = viewportHeight + elementHeight;
// 		const currentPosition = viewportHeight - rect.top;

// 		const newProgress = Math.max(
// 			0,
// 			Math.min(1, currentPosition / totalDistance),
// 		);

// 		progressRef.current = newProgress;

// 		if (callback) {
// 			callback(newProgress);
// 		}
// 	};

// 	useEffect(() => {
// 		const element = elementRef.current;
// 		if (!element) return;

// 		// Set the intersection observer ref to the same element
// 		inViewRef(element);
// 	}, [elementRef, inViewRef]);

// 	useEffect(() => {
// 		const element = elementRef.current;
// 		if (!element || !inView) return;

// 		// Initial calculation
// 		updateProgress();

// 		// Listen for scroll events only when in view

// 		window.addEventListener("resize", updateProgress);

// 		return () => {
// 			window.removeEventListener("resize", updateProgress);
// 		};
// 	}, [elementRef, callback, inView]);

// 	useLenis(() => {
// 		if (!inView) return;
// 		updateProgress();
// 	}, [inView]);

// 	return { progress: progressRef.current };
// }
