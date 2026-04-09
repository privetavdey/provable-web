"use client";

import cx from "classix";
import ArrowRight from "./ArrowRight";
import { useAnimateAlpha } from "@/lib/animation";

export type ButtonVariants = "dark" | "outline" | "glass" | "minimal";

export default function Button({
	label,
	href,
	variant = "dark",
	className = "",
	iconClassName = "",
	hideIcon = false,
	disableAnimation = false,
	type = "button",
	...rest
}: {
	label?: string;
	href?: string;
	variant?: ButtonVariants;
	className?: string;
	iconClassName?: string;
	hideIcon?: boolean;
	disableAnimation?: boolean;
	type?: "button" | "submit" | "reset";
}) {
	const { ref } = useAnimateAlpha({ disabled: disableAnimation });
	const Component = href ? "a" : "button";

	const themeVariants = {
		dark: "bg-offblack hover:bg-offblack/90 active:bg-offblack/80 text-white rounded-full shadow-dark-inner",
		minimal: "bg-transparent text-white rounded-full",
		outline:
			"border bg-black/10 backdrop-blur-sm rounded-full text-black/80 border-black/8 hover:border-black/12 hover:bg-black/14 active:bg-black/18 active:border-black/16 shadow-glass-bright",
		glass:
			"bg-white/8 border-white/16 hover:bg-white/16 active:bg-white/32 border rounded-full shadow-glass-dim backdrop-blur-sm text-white",
	};

	const iconClasses = {
		outline: "opacity-48",
		minimal: "",
		dark: "",
		glass: "opacity-50",
	};

	const baseClasses =
		"pl-24 pr-16 py-12 text-12-mono !text-[1.1rem] md:!text-[1.2rem] transition-colors duration-150 ease-quad-out group font-mono uppercase inline-flex gap-8 items-center active:scale-[0.97]";

	return (
		<Component
			ref={ref as React.RefObject<HTMLAnchorElement & HTMLButtonElement>}
			type={href ? undefined : type}
			className={cx(baseClasses, themeVariants[variant], className)}
			href={href && href.length > 0 ? href : undefined}
			{...rest}
		>
			{label}
			{!hideIcon && (
				<ArrowRight
					className={cx(
						"size-20 opacity-50 group-hover:opacity-100 duration-150 ease-quad-out",
						iconClasses[variant],
						iconClassName,
					)}
				/>
			)}
		</Component>
	);
}
