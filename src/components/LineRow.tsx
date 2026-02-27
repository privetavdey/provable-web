"use client";

import cx from "classix";
import { useAnimateDotLines } from "@lib/animation/animateDotLines";

interface LineRowProps {
	className?: string;
	theme?: "light" | "dark";
	animated?: boolean;
	count?: number;
}

export default function LineRow({
	className = "",
	theme = "light",
	animated = false,
	...rest
}: LineRowProps) {
	const gradients = {
		light:
			"repeating-linear-gradient(to right, rgb(255, 255, 255) 0px, rgb(255, 255, 255) 1px, transparent 1px, transparent 6.7px)",
		dark: "repeating-linear-gradient(to right, rgb(0, 0, 0) 0px, rgb(0, 0, 0) 1px, transparent 1px, transparent 6.7px)",
	};

	const { ref } = useAnimateDotLines();

	return (
		<div
			data-line-row
			{...rest}
			className={cx("w-full h-[10px] relative overflow-hidden", className)}
			style={{ backgroundImage: gradients[theme] }}
		>
			{animated && (
				<div
					ref={ref as React.RefObject<HTMLDivElement>}
					className="h-[10px] w-[10px] bg-white absolute left-0 top-0"
				/>
			)}
		</div>
	);
}
