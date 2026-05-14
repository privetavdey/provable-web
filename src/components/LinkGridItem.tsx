"use client";

import cx from "classix";
import ArrowRight from "./ArrowRight";
import { useAnimateAlpha } from "@/lib/animation/animateAlpha";

export default function LinkGridItem({
	label,
	href,
	description,
	icon,
	variant = "horizontal",
	spacing = "default",
	disableStagger = false,
	disableAnimation = false,
}: {
	label: string;
	href: string;
	description: string;
	icon?: string;
	variant: "vertical" | "horizontal";
	spacing?: "default" | "compact";
	disableStagger?: boolean;
	disableAnimation?: boolean;
}) {
	const iconSrc = icon
		? icon.startsWith("/")
			? icon
			: `/icons/${icon}.svg`
		: undefined;

	const { ref } = useAnimateAlpha({
		disabled: disableAnimation,
		animation: {
			duration: 1.2,
			ease: "power2.out",
		},
		intersection: {
			threshold: 0.1,
			triggerOnce: true,
		},
		stagger: {
			enabled: !disableStagger,
			groupThreshold: 500,
			staggerAmount: 0.08,
		},
	});

	return (
		<li
			ref={ref as React.RefObject<HTMLLIElement>}
			className={cx(
				"group cursor-pointer  duration-200 ease-quad-out group-hover:!bg-white/100 bg-white/0 rounded-md",
				variant === "vertical" && "p-0",
				variant === "horizontal" &&
					(spacing === "compact"
						? "pl-0 pr-16 py-10 lg:px-16 lg:pt-16 lg:pb-8"
						: "pl-0 pr-16 py-12 lg:p-16"),
			)}
		>
			<a href={href || undefined} className="block w-full">
				<div
					className={cx(
						"flex items-center gap-6",
						variant === "vertical" && "flex-col items-start gap-y-14",
					)}
				>
					{icon && (
						<img
							className={cx(
								"h-auto opacity-64",
								icon.startsWith("/") ? "w-auto" : "w-20",
							)}
							src={iconSrc}
							alt={label}
						/>
					)}
					<div className="flex items-center gap-8">
						<h3
							className={cx(
								"",
								variant === "vertical" && "font-bold text-16 lg:text-20",
								variant === "horizontal" && "font-semibold text-16",
							)}
						>
							{label}
						</h3>
						<ArrowRight
							className={cx(
								"opacity-50 duration-150 ease-quad-out group-hover:translate-x-2 group-hover:opacity-80",
								variant === "vertical" && "size-20",
								variant === "horizontal" && "size-20",
							)}
						/>
					</div>
				</div>

				{description && (
					<p
						className={cx(
							"opacity-65 duration-200 ease-quad-out group-hover:opacity-100 text-14",
							variant === "horizontal" && "block",
							spacing === "compact" ? "mt-6" : "mt-8",
						)}
					>
						{description}
					</p>
				)}
			</a>
		</li>
	);
}
