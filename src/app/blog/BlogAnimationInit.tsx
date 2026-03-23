"use client";

import { useEffect } from "react";
import { useAnimationStore } from "@/stores/animationStore";

/**
 * On blog pages there's no hero/WebGL scene to trigger introAnimationComplete.
 * This component sets it immediately so scroll animations work.
 */
export default function BlogAnimationInit() {
	const setIntroAnimationComplete = useAnimationStore(
		(state) => state.setIntroAnimationComplete,
	);

	useEffect(() => {
		setIntroAnimationComplete(true);
	}, [setIntroAnimationComplete]);

	return null;
}
