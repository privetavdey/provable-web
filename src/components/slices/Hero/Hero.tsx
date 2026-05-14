"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import ArrowRight from "../../ArrowRight";
import Button from "../../Button";
import LineRow from "../../LineRow";
import Canvas from "../../Canvas";
import HeroSubhead from "../HeroSubhead";
import LogoCanvas from "../../LogoCanvas";
import Slice from "../../Slice";
import gsap from "@/lib/gsap";

interface CalloutItem {
	heading: string;
	blurb: string;
	href?: string;
	icon?: string;
}

interface HeroProps {
	subhead: string;
	cta: {
		label: string;
		target: string;
	};
	leftText: string;
	rightText: string;
	callouts: CalloutItem[];
}

export default function Hero({
	subhead,
	cta,
	callouts,
	leftText,
	rightText,
}: HeroProps) {
	const headerRef = useRef<HTMLElement>(null);
	const glowRowRef = useRef<HTMLDivElement>(null);
	const [activeCallout, setActiveCallout] = useState(0);
	const calloutContentRef = useRef<HTMLDivElement>(null);
	const autoplayRef = useRef<ReturnType<typeof setInterval> | null>(null);

	const animateCallout = useCallback(
		(nextIndex: number) => {
			const el = calloutContentRef.current;
			if (!el || nextIndex === activeCallout) return;

			gsap.to(el, {
				opacity: 0,
				x: -20,
				duration: 0.25,
				ease: "power2.in",
				onComplete: () => {
					setActiveCallout(nextIndex);
					gsap.fromTo(
						el,
						{ opacity: 0, x: 20 },
						{ opacity: 1, x: 0, duration: 0.35, ease: "power2.out" },
					);
				},
			});
		},
		[activeCallout],
	);

	useEffect(() => {
		autoplayRef.current = setInterval(() => {
			const el = calloutContentRef.current;
			if (!el) return;

			gsap.to(el, {
				opacity: 0,
				x: -20,
				duration: 0.25,
				ease: "power2.in",
				onComplete: () => {
					setActiveCallout((prev) => {
						return (prev + 1) % (callouts?.length || 1);
					});
					gsap.fromTo(
						el,
						{ opacity: 0, x: 20 },
						{ opacity: 1, x: 0, duration: 0.35, ease: "power2.out" },
					);
				},
			});
		}, 5000);

		return () => {
			if (autoplayRef.current) clearInterval(autoplayRef.current);
		};
	}, [callouts?.length]);

	const handleDotClick = useCallback(
		(index: number) => {
			if (autoplayRef.current) clearInterval(autoplayRef.current);
			animateCallout(index);
		},
		[animateCallout],
	);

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

			<Slice className="relative z-3 flex flex-col justify-between h-screen pb-80 pt-[var(--nav-height)]">
				<div className="w-full">
					<LogoCanvas lerpFactor={0.1} />
					<div
						ref={glowRowRef}
						className="flex whitespace-nowrap items-center text-12-mono text-[1.1rem] md:text-[1.2rem] tracking-[0.01em] font-mono uppercase gap-20 w-full mt-32"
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
					<div className="lg:w-[30%] lg:min-w-[420px]">
						<HeroSubhead subhead={subhead} />
						<Button
							className="mt-20 justify-between lg:w-auto w-full"
							variant="glass"
							label={cta.label}
							iconClassName="rotate-90"
							onClick={scrollToNextSection}
						/>
					</div>
					<div className="w-full lg:w-[21%] md:w-1/2 overflow-hidden">
						<div
							ref={calloutContentRef}
							className="backdrop-blur-[8px] bg-white/4 px-16 py-16 text-left rounded-[16px] shadow-[inset_0_0_32px_0_rgba(255,255,255,0.12)]"
						>
							<div className="flex justify-between items-center mb-4">
								<a
									href={callouts[activeCallout]?.href || undefined}
									className="flex items-center gap-6"
								>
									{callouts[activeCallout]?.icon && (
										<img
											src={callouts[activeCallout].icon}
											alt=""
											className="h-12 w-auto shrink-0 opacity-80"
										/>
									)}
									<h3 className="text-12-mono text-[1.1rem] md:text-[1.2rem] tracking-[0.03em] opacity-88">
										{callouts[activeCallout]?.heading}
									</h3>
									<ArrowRight className="size-16" />
								</a>
								<div className="flex items-center gap-2">
									{callouts.map((_, i) => (
										<button
											type="button"
											key={`dot-${callouts[i].heading}`}
											onClick={() => handleDotClick(i)}
											className={`rounded-[2px] duration-200 ease-quad-out ${
												i === activeCallout
													? "size-12 bg-white opacity-64"
													: "h-12 w-2 bg-white opacity-32"
											}`}
										/>
									))}
								</div>
							</div>
							<p className="text-[1.2rem] md:text-[1.3rem] font-medium leading-[1.3] tracking-[-0.01em] opacity-64">
								{callouts[activeCallout]?.blurb}
							</p>
						</div>
					</div>
				</div>
			</Slice>
		</header>
	);
}
