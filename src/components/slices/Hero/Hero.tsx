"use client";

import { useCallback, useEffect, useRef } from "react";
import ArrowRight from "../../ArrowRight";
import Button from "../../Button";
import LineRow from "../../LineRow";
import Canvas from "../../Canvas";
import HeroSubhead from "../HeroSubhead";
import LogoCanvas from "../../LogoCanvas";
import Slice from "../../Slice";

interface HeroProps {
	subhead: string;
	cta: {
		label: string;
		target: string;
	};
	leftText: string;
	rightText: string;
	callout: {
		heading: string;
		blurb: string;
		target: string;
		icon?: string;
	};
}

export default function Hero({
	subhead,
	cta,
	callout,
	leftText,
	rightText,
}: HeroProps) {
	const headerRef = useRef<HTMLElement>(null);
	const glowRowRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const row = glowRowRef.current;
		if (!row) return;

		const handleMouseMove = (e: MouseEvent) => {
			const rect = row.getBoundingClientRect();
			row.style.setProperty("--glow-x", `${e.clientX - rect.left}px`);
			row.style.setProperty("--glow-y", `${e.clientY - rect.top}px`);
		};

		window.addEventListener("mousemove", handleMouseMove);
		return () => window.removeEventListener("mousemove", handleMouseMove);
	}, []);

	const handleLineUpdate = useCallback((x: number) => {
		const row = glowRowRef.current;
		if (!row) return;
		// Offset by the LineRow's left position within the row
		const lineRow = row.querySelector("[data-line-row]");
		const offset = lineRow ? (lineRow as HTMLElement).offsetLeft : 0;
		row.style.setProperty("--line-glow-x", `${x + offset}px`);
	}, []);

	const scrollToNextSection = () => {
		const next = headerRef.current?.nextElementSibling;
		if (next) {
			next.scrollIntoView({ behavior: "smooth" });
		}
	};

	return (
		<header
			ref={headerRef}
			className="text-white relative w-full h-[110vh] overflow-hidden"
		>
			<Canvas />
			<img
				src="/hero.webp"
				alt=""
				className="absolute -bottom-[50px] left-1/2 -translate-x-1/2 w-full lg:w-[2823px] z-2 pointer-events-none h-auto"
			/>

			<Slice className="relative z-3 flex flex-col justify-between h-screen pb-72 pt-[var(--nav-height)] !max-w-none">
				<div className="w-full">
					<LogoCanvas lerpFactor={0.1} />
					<div
						ref={glowRowRef}
						className="flex whitespace-nowrap items-center text-12-mono font-mono uppercase gap-20 w-full mt-32 tracking-[0.36px]"
						style={{
							maskImage: [
								"radial-gradient(circle 400px at var(--glow-x, -1000px) var(--glow-y, 50%), rgba(255,255,255,0.32) 0%, transparent 60%)",
								"radial-gradient(circle 150px at var(--line-glow-x, -1000px) 50%, rgba(255,255,255,0.32) 0%, transparent 80%)",
								"linear-gradient(rgba(255,255,255,0.48), rgba(255,255,255,0.48))",
							].join(", "),
							maskComposite: "add",
							WebkitMaskImage: [
								"radial-gradient(circle 400px at var(--glow-x, -1000px) var(--glow-y, 50%), rgba(255,255,255,0.32) 0%, transparent 60%)",
								"radial-gradient(circle 150px at var(--line-glow-x, -1000px) 50%, rgba(255,255,255,0.32) 0%, transparent 80%)",
								"linear-gradient(rgba(255,255,255,0.48), rgba(255,255,255,0.48))",
							].join(", "),
							WebkitMaskComposite: "source-over, source-over",
						}}
					>
						<div>{leftText}</div>
						<LineRow animated={true} onAnimationUpdate={handleLineUpdate} />
						<div>{rightText}</div>
					</div>
				</div>

				<div className="w-full flex-col gap-16 md:flex-row items-end justify-between flex">
					<div className="lg:w-[30%]">
						<HeroSubhead subhead={subhead} />
						<Button
							className="mt-12 justify-between lg:w-auto w-full"
							variant="glass"
							label={cta.label}
							iconClassName="rotate-90"
							onClick={scrollToNextSection}
						/>
					</div>
					<button
						type="button"
						className="backdrop-blur-[8px] w-full lg:w-[21%] md:w-1/2 bg-white/4 px-16 py-16 text-left rounded-[16px] shadow-[inset_0_0_32px_0_rgba(255,255,255,0.12)]"
					>
						<div className="flex justify-between items-center">
							<div className="flex items-center gap-6">
								<img
									src="/icons/shield-logo-white.svg"
									alt="Shield"
									className="h-12 w-auto shrink-0 opacity-80"
								/>
								<h3 className="font-mono text-[13px] uppercase tracking-[0.39px] leading-none">
									{callout.heading} App
								</h3>
								<ArrowRight className="size-16" />
							</div>
							<div className="flex items-center gap-2">
								<div className="size-12 rounded-[2px] bg-white" />
								<div className="h-12 w-2 rounded-[2px] bg-white/32" />
								<div className="h-12 w-2 rounded-[2px] bg-white/32" />
							</div>
						</div>
						<p className="mt-4 text-[14px] font-medium leading-[1.3] tracking-[-0.14px] opacity-64">
							{callout.blurb}
						</p>
					</button>
				</div>
			</Slice>
		</header>
	);
}
