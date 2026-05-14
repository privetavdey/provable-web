"use client";

import { useEffect, useRef, useCallback } from "react";
import gsap from "@/lib/gsap";
import { useMenuStore } from "@/stores/menuStore";

const SLIDE_PX = 8;
const MORPH_S = 0.2;
const SWITCH_S = 0.18;
const EASE_OPEN = "power2.out";
const EASE_CLOSE = "power2.in";

export default function NavDropdownContainer({
	panels,
	panelGridClassNames,
	backdropRef,
	onPanelMouseEnter,
	onPanelMouseLeave,
}: {
	panels: React.ReactNode[];
	panelGridClassNames?: (string | undefined)[];
	backdropRef: React.RefObject<HTMLDivElement | null>;
	onPanelMouseEnter?: () => void;
	onPanelMouseLeave?: () => void;
}) {
	const { activePanel } = useMenuStore();
	const containerRef = useRef<HTMLDivElement>(null);
	const innerRef = useRef<HTMLDivElement>(null);
	const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
	const prevPanelRef = useRef<number | null>(null);
	const isOpenRef = useRef(false);
	const switchTimelineRef = useRef<gsap.core.Timeline | null>(null);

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
				ref.style.width = "";
				ref.style.height = "";
				ref.style.pointerEvents = "auto";
			} else {
				ref.style.position = "absolute";
				ref.style.inset = "0";
				ref.style.opacity = "0";
				ref.style.transform = "translate3d(0,0,0)";
				ref.style.width = "";
				ref.style.height = "";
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
			ref.style.width = "";
			ref.style.height = "";
			ref.style.pointerEvents = "none";
		}
	};

	// biome-ignore lint/correctness/useExhaustiveDependencies: backdropRef is a stable ref
	useEffect(() => {
		const container = containerRef.current;
		const inner = innerRef.current;
		const backdrop = backdropRef.current;
		if (!container || !inner) return;

		const panelEls = panelRefs.current.filter(
			(ref): ref is HTMLDivElement => ref !== null,
		);
		switchTimelineRef.current?.kill();
		switchTimelineRef.current = null;
		gsap.killTweensOf([inner, ...panelEls]);

		if (activePanel !== null) {
			gsap.set(inner, { opacity: 1, scale: 1 });

			if (!isOpenRef.current) {
				// === OPEN ===
				isOpenRef.current = true;

				// Disable CSS transitions on panels for instant setup
				for (const ref of panelEls) {
					ref.style.transition = "none";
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
					{ y: -4 },
					{
						y: 0,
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
				const currentPanel = panelRefs.current[prev];
				const nextPanel = panelRefs.current[activePanel];
				const currentRect = currentPanel?.getBoundingClientRect();
				const currentOpacity = currentPanel
					? Number.parseFloat(getComputedStyle(currentPanel).opacity)
					: 1;
				const currentTransform = currentPanel
					? getComputedStyle(currentPanel).transform
					: "translate3d(0,0,0)";

				// 1. Capture current size (FLIP: First)
				const fromW = inner.offsetWidth;
				const fromH = inner.offsetHeight;

				// 2. Disable transitions and make all panels absolute
				for (const ref of panelEls) {
					ref.style.transition = "none";
				}

				// 3. Set new panel to relative to get target size (FLIP: Last)
				inner.style.width = "";
				inner.style.height = "";
				showPanel(activePanel);
				const toW = inner.offsetWidth;
				const toH = inner.offsetHeight;

				// 4. Freeze at old size (FLIP: Invert)
				inner.style.width = `${fromW}px`;
				inner.style.height = `${fromH}px`;

				// 5. Set up crossfade immediately so layout and content move together
				for (let i = 0; i < panelEls.length; i++) {
					const ref = panelEls[i];
					ref.style.position = "absolute";
					ref.style.inset = "0";
					ref.style.opacity = "0";
					ref.style.transform = "translate3d(0,0,0)";
					ref.style.width = "";
					ref.style.height = "";
					ref.style.pointerEvents = "none";
				}

				if (currentPanel && currentPanel !== nextPanel) {
					currentPanel.style.width = `${currentRect?.width ?? fromW}px`;
					currentPanel.style.height = `${currentRect?.height ?? fromH}px`;
					currentPanel.style.opacity = String(currentOpacity);
					currentPanel.style.transform = currentTransform;
				}

				if (nextPanel) {
					nextPanel.style.width = `${toW}px`;
					nextPanel.style.height = `${toH}px`;
					nextPanel.style.opacity = "0";
					nextPanel.style.transform = `translate3d(${SLIDE_PX * direction}px,0,0)`;
					nextPanel.style.pointerEvents = "auto";
				}

				// 6. Morph container and crossfade panels in a single timeline
				const timeline = gsap.timeline({
					onComplete: () => {
						showPanel(activePanel);
						inner.style.width = "";
						inner.style.height = "";
						switchTimelineRef.current = null;
					},
				});
				switchTimelineRef.current = timeline;

				timeline.to(
					inner,
					{
						width: toW,
						height: toH,
						duration: SWITCH_S,
						ease: "power2.out",
					},
					0,
				);

				if (currentPanel && currentPanel !== nextPanel) {
					timeline.to(
						currentPanel,
						{
							opacity: 0,
							x: -SLIDE_PX * direction,
							duration: SWITCH_S,
							ease: "power2.out",
						},
						0,
					);
				}

				if (nextPanel) {
					timeline.to(
						nextPanel,
						{
							opacity: 1,
							x: 0,
							duration: SWITCH_S,
							ease: "power2.out",
						},
						0,
					);
				}
			}

			prevPanelRef.current = activePanel;
		} else if (isOpenRef.current) {
			// === CLOSE ===
			isOpenRef.current = false;
			prevPanelRef.current = null;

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
			<div className="absolute top-[calc(var(--nav-height)-0.4rem)] left-0 right-0 z-20 max-w-[1536px] mx-auto px-margin-1 pointer-events-none">
				{/* biome-ignore lint/a11y/noStaticElementInteractions: dropdown hover boundary controls close timing */}
				<div
					ref={containerRef}
					data-nav-dropdown-panel
					onMouseEnter={onPanelMouseEnter}
					onMouseLeave={onPanelMouseLeave}
					className="w-fit pointer-events-auto -ml-15"
					style={{ display: "none" }}
				>
					<div
						ref={innerRef}
						className="grid relative rounded-[20px] overflow-hidden shadow-[0_8px_40px_-8px_rgba(0,0,0,0.15),0_2px_12px_-2px_rgba(0,0,0,0.08)]"
						style={{ transformOrigin: "top center" }}
					>
						<div className="absolute inset-0 bg-white shadow-[0_0_40px_0_rgba(255,255,255,0.44)_inset] rounded-[20px]" />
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
