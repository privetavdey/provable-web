"use client";

import { useEffect, useState } from "react";
import { useAnimationStore } from "@/stores/animationStore";

export default function IntroAnimation() {
	const { introAnimationComplete, setIntroAnimationComplete } =
		useAnimationStore();
	const [show, setShow] = useState(!introAnimationComplete);
	const [expanding, setExpanding] = useState(false);

	useEffect(() => {
		if (introAnimationComplete) return;

		const timer = setTimeout(() => {
			setExpanding(true);
			setIntroAnimationComplete(true);
		}, 200);

		return () => clearTimeout(timer);
	}, [introAnimationComplete, setIntroAnimationComplete]);

	useEffect(() => {
		if (expanding) {
			const hide = setTimeout(() => setShow(false), 1400);
			return () => clearTimeout(hide);
		}
	}, [expanding]);

	if (!show) return null;

	return (
		<div className="fixed inset-0 z-[9999] pointer-events-none">
			<div
				className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
				style={{
					width: expanding ? "300vmax" : 0,
					height: expanding ? "300vmax" : 0,
					background: "transparent",
					boxShadow: "0 0 0 200vmax #F4F4F4",
					filter: expanding ? "blur(0px)" : "blur(40px)",
					opacity: expanding ? 0 : 1,
					willChange: "width, height, filter, opacity",
					transition:
						"width 0.8s cubic-bezier(0.22, 1, 0.36, 1), height 0.8s cubic-bezier(0.22, 1, 0.36, 1), filter 0.7s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.4s ease-out 0.7s",
				}}
			/>
		</div>
	);
}
