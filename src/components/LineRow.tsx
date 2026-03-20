"use client";

import cx from "classix";
import { useAnimateDotLines } from "@lib/animation/animateDotLines";

interface LineRowProps {
	count?: number;
	className?: string;
	theme?: "light" | "dark";
	animated?: boolean;
	onAnimationUpdate?: (x: number) => void;
}

export default function LineRow({
	count = 70,
	className = "",
	theme = "light",
	animated = false,
	onAnimationUpdate,
	...rest
}: LineRowProps) {
	const themeVariants = {
		light: "bg-white",
		dark: "bg-black",
	};

	const { ref } = animated
		? // biome-ignore lint/correctness/useHookAtTopLevel: animated is stable across renders
			useAnimateDotLines({ onPositionUpdate: onAnimationUpdate })
		: { ref: null };

	return (
		<div
			data-line-row
			{...rest}
			className={cx(
				"flex opacity-30 lg:[&_div]:block [&_div]:nth-[2]:!hidden justify-between w-full relative overflow-hidden",
				className,
			)}
		>
			{Array.from({ length: count }).map((_, index) => (
				// biome-ignore lint/suspicious/noArrayIndexKey: static decorative lines
				<div className={cx("h-8 w-1", themeVariants[theme])} key={index} />
			))}

			{animated && (
				<div
					ref={ref as React.RefObject<HTMLDivElement>}
					className="h-8 w-8 bg-white absolute left-0 top-0"
				/>
			)}
		</div>
	);
}
