"use client";

import { useEffect, useRef, useCallback } from "react";
import gsap from "@/lib/gsap";
import { useMenuStore } from "@/stores/menuStore";

const SLIDE_PX = 8;
const TRANSITION_MS = 150;
const MORPH_S = 0.2;
const EASE_OPEN = "power2.out";
const EASE_CLOSE = "power2.in";
const CSS_EASE = "cubic-bezier(0.4, 0, 0.2, 1)";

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

	const setPanelRef = useCallback(
		(index: number) => (el: HTMLDivElement | null) => {
			panelRefs.current[index] = el;
		},
		[],
	);

	/** Set a single panel as the visible (relative) one, all others absolute + hidden */
	const showPanel = (index: number) => {
		for (let i = 0; i < panelRefs.current.length; i++) {
			const ref = panelRefs.current[i];
			if (!ref) continue;
			if (i === index) {
				ref.style.position = "relative";
				ref.style.inset = "auto";
				ref.style.opacity = "1";
				ref.style.transform = "translate3d(0,0,0)";
				ref.style.pointerEvents = "auto";
			} else {
				ref.style.position = "absolute";
				ref.style.inset = "0";
				ref.style.opacity = "0";
				ref.style.transform = "translate3d(0,0,0)";
				ref.style.pointerEvents = "none";
			}
		}
	};

	/** Hide all panels (for closed state) */
	const hideAllPanels = () => {
		for (const ref of panelRefs.current) {
			if (!ref) continue;
			ref.style.transition = "none";
			ref.style.position = "absolute";
			ref.style.inset = "0";
			ref.style.opacity = "0";
			ref.style.transform = "translate3d(0,0,0)";
			ref.style.pointerEvents = "none";
		}
	};

	// biome-ignore lint/correctness/useExhaustiveDependencies: backdropRef is a stable ref
	useEffect(() => {
		const container = containerRef.current;
		const inner = innerRef.current;
		const backdrop = backdropRef.current;
		if (!container || !inner) return;

		if (activePanel !== null) {
			gsap.killTweensOf(inner);

			if (!isOpenRef.current) {
				// === OPEN ===
				isOpenRef.current = true;

				// Disable CSS transitions on panels for instant setup
				for (const ref of panelRefs.current) {
					if (ref) ref.style.transition = "none";
				}

				// Show active panel — inner auto-sizes to its content
				showPanel(activePanel);

				// Reveal container
				gsap.set(container, {
					display: "block",
					visibility: "visible",
					pointerEvents: "auto",
				});

				// Animate inner entrance (no explicit w/h — content determines size)
				gsap.fromTo(
					inner,
					{ opacity: 0, y: -4, scale: 0.97 },
					{
						opacity: 1,
						y: 0,
						scale: 1,
						duration: MORPH_S,
						ease: EASE_OPEN,
					},
				);

				// Backdrop fade in
				if (backdrop) {
					gsap.killTweensOf(backdrop);
					backdrop.style.display = "block";
					gsap.fromTo(
						backdrop,
						{ opacity: 0 },
						{ opacity: 1, duration: MORPH_S, ease: EASE_OPEN },
					);
				}
			} else {
				// === SWITCH ===
				const prev = prevPanelRef.current ?? 0;
				const direction = activePanel > prev ? 1 : -1;

				// 1. Capture current size (FLIP: First)
				const fromW = inner.offsetWidth;
				const fromH = inner.offsetHeight;

				// 2. Disable transitions and make all panels absolute
				for (const ref of panelRefs.current) {
					if (ref) ref.style.transition = "none";
				}

				// 3. Set new panel to relative to get target size (FLIP: Last)
				showPanel(activePanel);
				const toW = inner.offsetWidth;
				const toH = inner.offsetHeight;

				// 4. Freeze at old size (FLIP: Invert)
				inner.style.width = `${fromW}px`;
				inner.style.height = `${fromH}px`;

				// 5. Set up crossfade — all panels absolute, new panel offset
				for (let i = 0; i < panelRefs.current.length; i++) {
					const ref = panelRefs.current[i];
					if (!ref) continue;
					ref.style.position = "absolute";
					ref.style.inset = "0";
					if (i === activePanel) {
						ref.style.opacity = "0";
						ref.style.transform = `translate3d(${SLIDE_PX * direction}px,0,0)`;
						ref.style.pointerEvents = "auto";
					}
				}

				// 6. Morph container to target size (FLIP: Play)
				gsap.to(inner, {
					width: toW,
					height: toH,
					duration: 0.25,
					ease: "power2.inOut",
					onComplete: () => {
						// Set active panel back to relative, clear explicit dims
						// Natural size now matches toW/toH — no snap
						showPanel(activePanel);
						inner.style.width = "";
						inner.style.height = "";
					},
				});

				// 7. CSS crossfade panels (next frame so initial positions apply)
				requestAnimationFrame(() => {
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
				});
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
				y: -4,
				scale: 0.97,
				duration: MORPH_S * 0.7,
				ease: EASE_CLOSE,
				onComplete: () => {
					gsap.set(container, { display: "none" });
					inner.style.width = "";
					inner.style.height = "";
					hideAllPanels();
				},
			});
		}
	}, [activePanel]);

	return (
		<div className="hidden lg:contents">
			<div className="absolute top-[var(--nav-height)] left-0 right-0 z-10 max-w-[1536px] mx-auto px-margin-1 pointer-events-none">
				<div
					ref={containerRef}
					className="pt-[0.6rem] w-fit pointer-events-auto -ml-15"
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
