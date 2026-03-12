"use client";

import cx from "classix";
import { useAnimateDotLines } from "@lib/animation/animateDotLines";

interface LineRowProps {
	count?: number;
	className?: string;
	theme?: "light" | "dark";
	animated?: boolean;
}

export default function LineRow({
	count = 70,
	className = "",
	theme = "light",
	animated = false,
	...rest
}: LineRowProps) {
	const themeVariants = {
		light: "bg-white",
		dark: "bg-black",
	};

	// biome-ignore lint/correctness/useHookAtTopLevel: animated is stable across renders
	const { ref } = animated ? useAnimateDotLines() : { ref: null };

	return (
		<div
			data-line-row
			{...rest}
			className={cx(
				"flex opacity-50 lg:[&_div]:block [&_div]:nth-[2]:!hidden justify-between w-full relative overflow-hidden",
				className,
			)}
		>
			{Array.from({ length: count }).map((_, index) => (
				// biome-ignore lint/suspicious/noArrayIndexKey: static decorative lines
				<div className={cx("h-10 w-1", themeVariants[theme])} key={index} />
			))}

			{animated && (
				<div
					ref={ref as React.RefObject<HTMLDivElement>}
					className="h-10 w-10 bg-white absolute left-0 top-0"
				/>
			)}
		</div>
	);
}
