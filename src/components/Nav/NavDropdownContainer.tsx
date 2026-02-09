"use client";

import { useEffect, useRef, useCallback } from "react";
import gsap from "@/lib/gsap";
import { useMenuStore } from "@/stores/menuStore";

export default function NavDropdownContainer({
	panels,
}: {
	panels: React.ReactNode[];
}) {
	const { activePanel } = useMenuStore();
	const containerRef = useRef<HTMLDivElement>(null);
	const innerRef = useRef<HTMLDivElement>(null);
	const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
	const prevPanelRef = useRef<number | null>(null);
	const isOpenRef = useRef(false);

	const setPanelRef = useCallback(
		(index: number) => (el: HTMLDivElement | null) => {
			panelRefs.current[index] = el;
		},
		[],
	);

	// Measure a single panel's natural dimensions
	const measurePanel = useCallback((index: number) => {
		const container = containerRef.current;
		const inner = innerRef.current;
		const panel = panelRefs.current[index];
		if (!container || !inner || !panel) return { width: 0, height: 0 };

		// Temporarily make container visible for measurement
		const containerHidden = container.style.display === "none";
		if (containerHidden) {
			container.style.display = "block";
			container.style.visibility = "hidden";
			container.style.pointerEvents = "none";
		}

		// Save inner styles
		const savedInner = {
			width: inner.style.width,
			height: inner.style.height,
			overflow: inner.style.overflow,
		};
		inner.style.width = "auto";
		inner.style.height = "auto";
		inner.style.overflow = "visible";

		// Save panel styles and make measurable
		const savedPanel = panel.style.cssText;
		panel.style.position = "relative";
		panel.style.visibility = "hidden";
		panel.style.opacity = "1";
		panel.style.pointerEvents = "none";

		const dims = {
			width: inner.offsetWidth,
			height: inner.offsetHeight,
		};

		// Restore everything
		panel.style.cssText = savedPanel;
		inner.style.width = savedInner.width;
		inner.style.height = savedInner.height;
		inner.style.overflow = savedInner.overflow;

		if (containerHidden) {
			container.style.display = "none";
			container.style.visibility = "";
			container.style.pointerEvents = "";
		}

		return dims;
	}, []);

	useEffect(() => {
		const container = containerRef.current;
		const inner = innerRef.current;
		if (!container || !inner) return;

		if (activePanel !== null) {
			const dims = measurePanel(activePanel);
			if (!dims.width && !dims.height) return;

			gsap.killTweensOf(inner);
			panelRefs.current.forEach((ref) => {
				if (ref) gsap.killTweensOf(ref);
			});

			if (!isOpenRef.current) {
				// === OPEN ===
				isOpenRef.current = true;

				// Show container, set size, start hidden
				gsap.set(container, {
					display: "block",
					visibility: "visible",
					pointerEvents: "auto",
				});
				gsap.set(inner, {
					width: dims.width,
					height: dims.height,
					opacity: 0,
					y: -8,
					scale: 0.98,
				});

				// Show only the active panel
				panelRefs.current.forEach((ref, i) => {
					if (!ref) return;
					gsap.set(ref, {
						opacity: i === activePanel ? 1 : 0,
						pointerEvents: i === activePanel ? "auto" : "none",
					});
				});

				// Animate in
				gsap.to(inner, {
					opacity: 1,
					y: 0,
					scale: 1,
					duration: 0.25,
					ease: "power3.out",
				});
			} else {
				// === SWITCH ===

				// Morph container size
				gsap.to(inner, {
					width: dims.width,
					height: dims.height,
					duration: 0.35,
					ease: "power3.out",
				});

				// Crossfade panels
				panelRefs.current.forEach((ref, i) => {
					if (!ref) return;
					if (i === activePanel) {
						gsap.fromTo(
							ref,
							{ opacity: 0 },
							{
								opacity: 1,
								duration: 0.2,
								delay: 0.06,
								ease: "power2.out",
							},
						);
						ref.style.pointerEvents = "auto";
					} else {
						gsap.to(ref, {
							opacity: 0,
							duration: 0.15,
							ease: "power2.in",
						});
						ref.style.pointerEvents = "none";
					}
				});
			}

			prevPanelRef.current = activePanel;
		} else if (isOpenRef.current) {
			// === CLOSE ===
			isOpenRef.current = false;
			prevPanelRef.current = null;

			gsap.killTweensOf(inner);
			panelRefs.current.forEach((ref) => {
				if (ref) gsap.killTweensOf(ref);
			});

			gsap.to(inner, {
				opacity: 0,
				y: -8,
				scale: 0.98,
				duration: 0.2,
				ease: "power3.in",
				onComplete: () => {
					gsap.set(container, { display: "none" });
					panelRefs.current.forEach((ref) => {
						if (ref) gsap.set(ref, { opacity: 0, pointerEvents: "none" });
					});
				},
			});
		}
	}, [activePanel, measurePanel]);

	// Re-measure on resize if open
	useEffect(() => {
		const onResize = () => {
			if (activePanel !== null && innerRef.current) {
				const dims = measurePanel(activePanel);
				if (dims.width && dims.height) {
					gsap.set(innerRef.current, {
						width: dims.width,
						height: dims.height,
					});
				}
			}
		};
		window.addEventListener("resize", onResize);
		return () => window.removeEventListener("resize", onResize);
	}, [measurePanel, activePanel]);

	return (
		<div className="hidden md:contents">
			<div
				ref={containerRef}
				className="absolute top-[var(--nav-height)] left-0 md:left-margin-1 z-10 pt-[1.6rem]"
				style={{ display: "none" }}
			>
				<div
					ref={innerRef}
					className="rounded-md overflow-hidden backdrop-blur-[32px] bg-white/80 shadow-[0_0_40px_0_rgba(255,255,255,0.44)_inset] relative"
					style={{ transformOrigin: "top center" }}
				>
					{panels.map((panel, index) => (
						<div
							key={index}
							ref={setPanelRef(index)}
							className="flex flex-col lg:grid lg:grid-cols-[auto_auto] gap-8 p-8 absolute inset-0"
							style={{ opacity: 0, pointerEvents: "none" }}
						>
							{panel}
						</div>
					))}
				</div>
			</div>
		</div>
	);
}
