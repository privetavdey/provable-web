"use client";

import cx from "classix";
import gsap, { ScrollTrigger } from "@/lib/gsap";
import { useEffect, useRef } from "react";

export default function Tag({
	icon,
	label,
	className,
	delay = 0,
}: {
	icon: string | string[];
	label: string;
	className?: string;
	delay?: number;
}) {
	const icons = Array.isArray(icon) ? icon : [icon];
	const ref = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const el = ref.current;
		if (!el) return;

		gsap.set(el, { opacity: 0, y: 20, filter: "blur(8px)" });

		const trigger = ScrollTrigger.create({
			trigger: el,
			start: "top bottom-=50",
			once: true,
			onEnter: () => {
				gsap.to(el, {
					opacity: 1,
					y: 0,
					filter: "blur(0px)",
					duration: 0.6,
					ease: "expo.out",
					delay,
				});
			},
		});

		return () => {
			trigger.kill();
		};
	}, [delay]);

	return (
		<div
			ref={ref}
			data-tag
			className={cx(
				"z-4 flex flex-col items-center justify-center w-[148px] h-[88px] px-16 py-24 gap-12 rounded-[24px] border border-white bg-gradient-to-b from-[rgba(7,5,4,0.02)] to-[rgba(7,5,4,0.01)] backdrop-blur-[20px] shadow-[0px_12px_24px_0px_white]",
				className,
			)}
		>
			<div className="flex items-center justify-center gap-2">
				{icons.map((ic) => (
					<img key={ic} src={`/icons/${ic}.svg`} alt="" className="w-24 h-24" />
				))}
			</div>
			<span className="text-12-mono opacity-85 font-mono text-center uppercase">
				{label}
			</span>
		</div>
	);
}
