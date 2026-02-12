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

	// Stagger-animate direct children of the active panel
	const animatePanelChildren = useCallback((panelIndex: number) => {
		const panel = panelRefs.current[panelIndex];
		if (!panel) return;
		const children = panel.children;
		gsap.fromTo(
			children,
			{ opacity: 0, y: 8 },
			{
				opacity: 1,
				y: 0,
				duration: 0.3,
				stagger: 0.05,
				ease: "power2.out",
				delay: 0.08,
			},
		);
	}, []);

	// Measure a panel's natural dimensions
	const measurePanel = useCallback((index: number) => {
		const container = containerRef.current;
		const inner = innerRef.current;
		const panel = panelRefs.current[index];
		if (!container || !inner || !panel) return { width: 0, height: 0 };

		const containerHidden = container.style.display === "none";
		if (containerHidden) {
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
		panelRefs.current.forEach((ref) => {
			if (ref) {
				ref.style.position = "absolute";
				ref.style.inset = "0";
				ref.style.visibility = "hidden";
				ref.style.opacity = "0";
			}
		});
		panel.style.position = "relative";
		panel.style.inset = "auto";
		panel.style.visibility = "hidden";
		panel.style.opacity = "1";

		const rect = inner.getBoundingClientRect();
		const dims = {
			width: Math.ceil(rect.width),
			height: Math.ceil(rect.height),
		};

		panelRefs.current.forEach((ref, i) => {
			if (ref) ref.style.cssText = savedStyles[i];
		});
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

				gsap.set(container, {
					display: "block",
					visibility: "visible",
					pointerEvents: "auto",
				});

				// Active panel in flow, others out of flow
				panelRefs.current.forEach((ref, i) => {
					if (!ref) return;
					if (i === activePanel) {
						gsap.set(ref, {
							position: "relative",
							inset: "auto",
							opacity: 1,
							pointerEvents: "auto",
						});
					} else {
						gsap.set(ref, {
							position: "absolute",
							inset: "0",
							opacity: 0,
							pointerEvents: "none",
						});
					}
				});

				gsap.set(inner, {
					opacity: 0,
					y: -8,
					scale: 0.98,
				});

				gsap.to(inner, {
					opacity: 1,
					y: 0,
					scale: 1,
					duration: 0.25,
					ease: "power3.out",
				});

				animatePanelChildren(activePanel);
			} else {
				// === SWITCH ===

				// Freeze current size for smooth morph
				const currentRect = inner.getBoundingClientRect();
				gsap.set(inner, {
					width: Math.ceil(currentRect.width),
					height: Math.ceil(currentRect.height),
				});

				// Swap positions: active in flow, others out
				panelRefs.current.forEach((ref, i) => {
					if (!ref) return;
					if (i === activePanel) {
						gsap.set(ref, {
							position: "relative",
							inset: "auto",
							width: dims.width,
						});
					} else if (ref.style.position !== "absolute") {
						gsap.set(ref, { position: "absolute", inset: "0" });
					}
				});

				// Morph container to new size
				gsap.to(inner, {
					width: dims.width,
					height: dims.height,
					duration: 0.35,
					ease: "power3.out",
					onComplete: () => {
						inner.style.width = "";
						inner.style.height = "";
						// Release width lock on the active panel
						const activeRef = panelRefs.current[activePanel];
						if (activeRef) activeRef.style.width = "";
					},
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
						animatePanelChildren(i);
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
					inner.style.width = "";
					inner.style.height = "";
					panelRefs.current.forEach((ref) => {
						if (ref) {
							gsap.set(ref, {
								position: "absolute",
								inset: "0",
								opacity: 0,
								pointerEvents: "none",
							});
						}
					});
				},
			});
		}
	}, [activePanel, measurePanel, animatePanelChildren]);

	return (
		<div className="hidden md:contents">
			<div
				ref={containerRef}
				className="absolute top-[var(--nav-height)] left-0 md:left-margin-1 z-10 pt-[1.6rem]"
				style={{ display: "none" }}
			>
				<div
					ref={innerRef}
					className="grid relative rounded-md overflow-hidden backdrop-blur-[32px] bg-white/80 shadow-[0_0_40px_0_rgba(255,255,255,0.44)_inset]"
					style={{ transformOrigin: "top center" }}
				>
					{panels.map((panel, index) => (
						<div
							// biome-ignore lint/suspicious/noArrayIndexKey: panels order is static
							key={index}
							ref={setPanelRef(index)}
							className="flex flex-col gap-8 p-8 col-start-1 row-start-1 md:min-w-[490px]"
							style={{
								opacity: 0,
								pointerEvents: "none",
								position: "absolute",
								inset: "0",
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
