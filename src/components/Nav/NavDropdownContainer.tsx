"use client";

import { useEffect, useRef, useCallback } from "react";
import gsap from "@/lib/gsap";
import { useMenuStore } from "@/stores/menuStore";

const SLIDE_PX = 16;
const TRANSITION_MS = 200;
const MORPH_MS = 250;

export default function NavDropdownContainer({
	panels,
}: {
	panels: React.ReactNode[];
}) {
	const { activePanel } = useMenuStore();
	const containerRef = useRef<HTMLDivElement>(null);
	const innerRef = useRef<HTMLDivElement>(null);
	const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
	const backdropRef = useRef<HTMLDivElement>(null);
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

		// Hide all panels
		for (const ref of panelRefs.current) {
			if (ref) {
				ref.style.position = "absolute";
				ref.style.inset = "0";
				ref.style.visibility = "hidden";
				ref.style.opacity = "0";
			}
		}

		// Measure each one in isolation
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

		// Restore everything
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

	// Measure on mount and resize
	useEffect(() => {
		measureAllPanels();
		const onResize = () => measureAllPanels();
		window.addEventListener("resize", onResize);
		return () => window.removeEventListener("resize", onResize);
	}, [measureAllPanels]);

	useEffect(() => {
		const container = containerRef.current;
		const inner = innerRef.current;
		if (!container || !inner) return;

		if (activePanel !== null) {
			const dims = dimsCache.current[activePanel];
			if (!dims || (!dims.width && !dims.height)) return;

			gsap.killTweensOf(inner);

			if (!isOpenRef.current) {
				// === OPEN ===
				isOpenRef.current = true;

				// Disable CSS transitions for instant setup
				for (const ref of panelRefs.current) {
					if (ref) ref.style.transition = "none";
				}

				// Set starting state BEFORE revealing container
				gsap.set(inner, { opacity: 0, y: -8, scale: 0.98 });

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

				// Fade in backdrop
				if (backdropRef.current) {
					backdropRef.current.style.display = "block";
					gsap.fromTo(
						backdropRef.current,
						{ opacity: 0 },
						{
							opacity: 1,
							duration: MORPH_MS / 1000,
							ease: "power2.out",
						},
					);
				}

				gsap.to(inner, {
					opacity: 1,
					y: 0,
					scale: 1,
					duration: MORPH_MS / 1000,
					ease: "power3.out",
				});
			} else {
				// === SWITCH ===
				const prev = prevPanelRef.current ?? 0;
				const direction = activePanel > prev ? 1 : -1;

				// Freeze current size for smooth morph
				const currentRect = inner.getBoundingClientRect();
				gsap.set(inner, {
					width: Math.ceil(currentRect.width),
					height: Math.ceil(currentRect.height),
				});

				// Position active panel in flow, others absolute
				for (let i = 0; i < panelRefs.current.length; i++) {
					const ref = panelRefs.current[i];
					if (!ref) continue;
					// Disable transitions for layout swap
					ref.style.transition = "none";
					if (i === activePanel) {
						ref.style.position = "relative";
						ref.style.inset = "auto";
						ref.style.width = `${dims.width}px`;
						// Start off-screen in direction
						ref.style.opacity = "0";
						ref.style.transform = `translate3d(${SLIDE_PX * direction}px,0,0)`;
						ref.style.pointerEvents = "auto";
					} else if (ref.style.position !== "absolute") {
						ref.style.position = "absolute";
						ref.style.inset = "0";
					}
				}

				// Force reflow so the "no transition" state applies
				void inner.offsetHeight;

				// Now enable CSS transitions and animate
				for (let i = 0; i < panelRefs.current.length; i++) {
					const ref = panelRefs.current[i];
					if (!ref) continue;
					ref.style.transition = `opacity ${TRANSITION_MS}ms ease-out, transform ${TRANSITION_MS}ms ease-out`;
					if (i === activePanel) {
						ref.style.opacity = "1";
						ref.style.transform = "translate3d(0,0,0)";
					} else {
						ref.style.opacity = "0";
						ref.style.transform = `translate3d(${-SLIDE_PX * direction}px,0,0)`;
						ref.style.pointerEvents = "none";
					}
				}

				// Morph container size — only GSAP tween running
				gsap.to(inner, {
					width: dims.width,
					height: dims.height,
					duration: MORPH_MS / 1000,
					ease: "power2.out",
					onComplete: () => {
						inner.style.width = "";
						inner.style.height = "";
						const activeRef = panelRefs.current[activePanel];
						if (activeRef) activeRef.style.width = "";
					},
				});
			}

			prevPanelRef.current = activePanel;
		} else if (isOpenRef.current) {
			// === CLOSE ===
			isOpenRef.current = false;
			prevPanelRef.current = null;

			gsap.killTweensOf(inner);

			// Fade out backdrop
			if (backdropRef.current) {
				gsap.to(backdropRef.current, {
					opacity: 0,
					duration: MORPH_MS / 1000,
					ease: "power2.in",
					onComplete: () => {
						if (backdropRef.current) backdropRef.current.style.display = "none";
					},
				});
			}

			gsap.to(inner, {
				opacity: 0,
				y: -8,
				scale: 0.98,
				duration: MORPH_MS / 1000,
				ease: "power3.in",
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
	}, [activePanel]);

	return (
		<div className="hidden md:contents">
			<div
				ref={backdropRef}
				className="fixed inset-0 -z-1 backdrop-blur-[6px] bg-black/5"
				style={{ display: "none", opacity: 0 }}
			/>
			<div
				ref={containerRef}
				className="absolute top-[var(--nav-height)] left-0 md:left-margin-1 z-10 pt-[1.6rem]"
				style={{ display: "none" }}
			>
				<div
					ref={innerRef}
					className="grid relative rounded-xl overflow-hidden shadow-[0_8px_40px_-8px_rgba(0,0,0,0.15),0_2px_12px_-2px_rgba(0,0,0,0.08)]"
					style={{ transformOrigin: "top center" }}
				>
					<div className="absolute inset-0 backdrop-blur-[8px] bg-white/80 shadow-[0_0_40px_0_rgba(255,255,255,0.44)_inset] rounded-xl" />
					{panels.map((panel, index) => (
						<div
							// biome-ignore lint/suspicious/noArrayIndexKey: panels order is static
							key={index}
							ref={setPanelRef(index)}
							className="relative z-1 flex flex-col gap-8 p-8 col-start-1 row-start-1 md:min-w-[490px]"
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
	);
}
