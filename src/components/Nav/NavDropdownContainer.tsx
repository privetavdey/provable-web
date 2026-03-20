"use client";

import { useEffect, useRef, useCallback } from "react";
import gsap from "@/lib/gsap";
import { useMenuStore } from "@/stores/menuStore";

const SLIDE_PX = 12;
const TRANSITION_MS = 220;
const MORPH_S = 0.35;
const EASE_OPEN = "expo.out";
const EASE_CLOSE = "power2.inOut";
const CSS_EASE = "cubic-bezier(0.19, 1, 0.22, 1)";

export default function NavDropdownContainer({
	panels,
	panelGridClassNames,
	backdropRef,
}: {
	panels: React.ReactNode[];
	panelGridClassNames?: (string | undefined)[];
	backdropRef: React.RefObject<HTMLDivElement | null>;
}) {
	const { activePanel } = useMenuStore();
	const containerRef = useRef<HTMLDivElement>(null);
	const innerRef = useRef<HTMLDivElement>(null);
	const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
	const prevPanelRef = useRef<number | null>(null);
	const isOpenRef = useRef(false);
	const dimsCache = useRef<{ width: number; height: number }[]>([]);

	const setPanelRef = useCallback(
		(index: number) => (el: HTMLDivElement | null) => {
			panelRefs.current[index] = el;
		},
		[],
	);

	// Measure all panels once and cache
	const measureAllPanels = useCallback(() => {
		const container = containerRef.current;
		const inner = innerRef.current;
		if (!container || !inner) return;

		const wasHidden = container.style.display === "none";
		if (wasHidden) {
			container.style.display = "block";
			container.style.visibility = "hidden";
			container.style.pointerEvents = "none";
		}

		const savedInner = {
			width: inner.style.width,
			height: inner.style.height,
			overflow: inner.style.overflow,
		};
		inner.style.width = "";
		inner.style.height = "";
		inner.style.overflow = "visible";

		const savedStyles = panelRefs.current.map(
			(ref) => ref?.style.cssText || "",
		);

		for (const ref of panelRefs.current) {
			if (ref) {
				ref.style.position = "absolute";
				ref.style.inset = "0";
				ref.style.visibility = "hidden";
				ref.style.opacity = "0";
			}
		}

		dimsCache.current = panelRefs.current.map((panel) => {
			if (!panel) return { width: 0, height: 0 };
			panel.style.position = "relative";
			panel.style.inset = "auto";
			panel.style.opacity = "1";
			const rect = inner.getBoundingClientRect();
			const dims = {
				width: Math.ceil(rect.width),
				height: Math.ceil(rect.height),
			};
			panel.style.position = "absolute";
			panel.style.inset = "0";
			panel.style.opacity = "0";
			return dims;
		});

		panelRefs.current.forEach((ref, i) => {
			if (ref) ref.style.cssText = savedStyles[i];
		});
		inner.style.width = savedInner.width;
		inner.style.height = savedInner.height;
		inner.style.overflow = savedInner.overflow;

		if (wasHidden) {
			container.style.display = "none";
			container.style.visibility = "";
			container.style.pointerEvents = "";
		}
	}, []);

	useEffect(() => {
		measureAllPanels();
		document.fonts.ready.then(() => measureAllPanels());
		const onResize = () => {
			measureAllPanels();
			if (
				isOpenRef.current &&
				innerRef.current &&
				prevPanelRef.current !== null
			) {
				const dims = dimsCache.current[prevPanelRef.current];
				if (dims) {
					innerRef.current.style.width = `${dims.width}px`;
					innerRef.current.style.height = `${dims.height}px`;
				}
			}
		};
		window.addEventListener("resize", onResize);
		return () => window.removeEventListener("resize", onResize);
	}, [measureAllPanels]);

	// biome-ignore lint/correctness/useExhaustiveDependencies: backdropRef is a stable ref, .current doesn't belong in deps
	useEffect(() => {
		const container = containerRef.current;
		const inner = innerRef.current;
		const backdrop = backdropRef.current;
		if (!container || !inner) return;

		if (activePanel !== null) {
			const dims = dimsCache.current[activePanel];
			if (!dims || (!dims.width && !dims.height)) return;

			gsap.killTweensOf(inner);

			if (!isOpenRef.current) {
				// === OPEN ===
				isOpenRef.current = true;

				for (const ref of panelRefs.current) {
					if (ref) ref.style.transition = "none";
				}

				// Size the container to the target panel immediately
				inner.style.width = `${dims.width}px`;
				inner.style.height = `${dims.height}px`;

				gsap.set(inner, { opacity: 0, y: -6, scale: 0.97 });

				for (let i = 0; i < panelRefs.current.length; i++) {
					const ref = panelRefs.current[i];
					if (!ref) continue;
					if (i === activePanel) {
						ref.style.opacity = "1";
						ref.style.transform = "translate3d(0,0,0)";
						ref.style.pointerEvents = "auto";
						ref.style.position = "relative";
						ref.style.inset = "auto";
					} else {
						ref.style.opacity = "0";
						ref.style.transform = "translate3d(0,0,0)";
						ref.style.pointerEvents = "none";
						ref.style.position = "absolute";
						ref.style.inset = "0";
					}
				}

				gsap.set(container, {
					display: "block",
					visibility: "visible",
					pointerEvents: "auto",
				});

				if (backdrop) {
					gsap.killTweensOf(backdrop);
					backdrop.style.display = "block";
					gsap.fromTo(
						backdrop,
						{ opacity: 0 },
						{ opacity: 1, duration: MORPH_S, ease: EASE_OPEN },
					);
				}

				gsap.to(inner, {
					opacity: 1,
					y: 0,
					scale: 1,
					duration: MORPH_S,
					ease: EASE_OPEN,
					delay: 0.04,
					onComplete: () => {
						const explicitW = parseFloat(inner.style.width) || 0;
						const explicitH = parseFloat(inner.style.height) || 0;
						measureAllPanels();
						const freshDims = dimsCache.current[activePanel];
						if (
							freshDims &&
							(Math.abs(freshDims.width - explicitW) > 2 ||
								Math.abs(freshDims.height - explicitH) > 2)
						) {
							gsap.to(inner, {
								width: freshDims.width,
								height: freshDims.height,
								duration: 0.2,
								ease: "power2.out",
								onComplete: () => {
									inner.style.width = "";
									inner.style.height = "";
								},
							});
						} else {
							inner.style.width = "";
							inner.style.height = "";
						}
					},
				});
			} else {
				// === SWITCH ===
				const prev = prevPanelRef.current ?? 0;
				const direction = activePanel > prev ? 1 : -1;

				// Disable transitions for instant layout swap
				for (const ref of panelRefs.current) {
					if (ref) ref.style.transition = "none";
				}

				// Freeze current size
				const currentRect = inner.getBoundingClientRect();
				inner.style.width = `${Math.ceil(currentRect.width)}px`;
				inner.style.height = `${Math.ceil(currentRect.height)}px`;

				// Keep ALL panels absolute during crossfade to prevent layout glitch
				for (let i = 0; i < panelRefs.current.length; i++) {
					const ref = panelRefs.current[i];
					if (!ref) continue;
					ref.style.position = "absolute";
					ref.style.inset = "0";
					if (i === activePanel) {
						ref.style.width = `${dims.width}px`;
						ref.style.opacity = "0";
						ref.style.transform = `translate3d(${SLIDE_PX * direction}px,0,0)`;
						ref.style.pointerEvents = "auto";
					}
				}

				// Force reflow so layout swap applies before transitions
				void inner.offsetHeight;

				// Morph container size via GSAP
				gsap.to(inner, {
					width: dims.width,
					height: dims.height,
					duration: MORPH_S,
					ease: EASE_OPEN,
					onComplete: () => {
						const activeRef = panelRefs.current[activePanel];
						if (activeRef) {
							activeRef.style.position = "relative";
							activeRef.style.inset = "auto";
							activeRef.style.width = "";
						}
						const explicitW = parseFloat(inner.style.width) || 0;
						const explicitH = parseFloat(inner.style.height) || 0;
						measureAllPanels();
						const freshDims = dimsCache.current[activePanel];
						if (
							freshDims &&
							(Math.abs(freshDims.width - explicitW) > 2 ||
								Math.abs(freshDims.height - explicitH) > 2)
						) {
							gsap.to(inner, {
								width: freshDims.width,
								height: freshDims.height,
								duration: 0.2,
								ease: "power2.out",
								onComplete: () => {
									inner.style.width = "";
									inner.style.height = "";
								},
							});
						} else {
							inner.style.width = "";
							inner.style.height = "";
						}
					},
				});

				// CSS transitions for panel crossfade (compositor thread)
				for (let i = 0; i < panelRefs.current.length; i++) {
					const ref = panelRefs.current[i];
					if (!ref) continue;
					ref.style.transition = `opacity ${TRANSITION_MS}ms ${CSS_EASE}, transform ${TRANSITION_MS}ms ${CSS_EASE}`;
					if (i === activePanel) {
						ref.style.opacity = "1";
						ref.style.transform = "translate3d(0,0,0)";
					} else {
						ref.style.opacity = "0";
						ref.style.transform = `translate3d(${-SLIDE_PX * direction}px,0,0)`;
						ref.style.pointerEvents = "none";
					}
				}
			}

			prevPanelRef.current = activePanel;
		} else if (isOpenRef.current) {
			// === CLOSE ===
			isOpenRef.current = false;
			prevPanelRef.current = null;

			gsap.killTweensOf(inner);

			if (backdrop) {
				gsap.to(backdrop, {
					opacity: 0,
					duration: MORPH_S * 0.7,
					ease: EASE_CLOSE,
					onComplete: () => {
						if (backdrop) backdrop.style.display = "none";
					},
				});
			}

			gsap.to(inner, {
				opacity: 0,
				y: -6,
				scale: 0.97,
				duration: MORPH_S * 0.7,
				ease: EASE_CLOSE,
				onComplete: () => {
					gsap.set(container, { display: "none" });
					inner.style.width = "";
					inner.style.height = "";
					for (const ref of panelRefs.current) {
						if (!ref) continue;
						ref.style.transition = "none";
						ref.style.position = "absolute";
						ref.style.inset = "0";
						ref.style.opacity = "0";
						ref.style.transform = "translate3d(0,0,0)";
						ref.style.pointerEvents = "none";
					}
				},
			});
		}
	}, [activePanel, measureAllPanels]);

	return (
		<div className="hidden lg:contents">
			<div className="absolute top-[var(--nav-height)] left-0 right-0 z-10 mx-auto px-margin-1 pointer-events-none">
				<div
					ref={containerRef}
					className="pt-[0.6rem] w-fit pointer-events-auto"
					style={{ display: "none" }}
				>
					<div
						ref={innerRef}
						className="grid relative rounded-[20px] overflow-hidden shadow-[0_8px_40px_-8px_rgba(0,0,0,0.15),0_2px_12px_-2px_rgba(0,0,0,0.08)]"
						style={{ transformOrigin: "top center" }}
					>
						<div className="absolute inset-0 backdrop-blur-[8px] bg-white/80 shadow-[0_0_40px_0_rgba(255,255,255,0.44)_inset] rounded-[20px]" />
						{panels.map((panel, index) => (
							<div
								// biome-ignore lint/suspicious/noArrayIndexKey: panels order is static
								key={index}
								ref={setPanelRef(index)}
								className={`relative z-1 grid grid-cols-1 ${panelGridClassNames?.[index] || "md:grid-cols-2"} gap-8 p-8 col-start-1 row-start-1 md:min-w-[900px]`}
								style={{
									opacity: 0,
									pointerEvents: "none",
									position: "absolute",
									inset: "0",
									transform: "translate3d(0,0,0)",
									willChange: "transform, opacity",
								}}
							>
								{panel}
							</div>
						))}
					</div>
				</div>
			</div>
		</div>
	);
}
