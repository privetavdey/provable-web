"use client";

import data from "@/lib/data";
import { useMenuStore } from "@/stores/menuStore";
import ContentSections from "../ContentSections";
import Accordion from "../Accordion/Accordion";
import { useEffect, useRef } from "react";
import gsap from "@/lib/gsap";

const DURATION = 0.3;
const EASE_OPEN = "expo.out";
const EASE_CLOSE = "power2.inOut";

export default function MobileNavPanel({
	components,
	panels,
}: {
	// biome-ignore lint/suspicious/noExplicitAny: slice components have varying prop types
	components: Record<string, React.ComponentType<any>>;
	panels?: {
		label: string;
		sections: { _type: string; [key: string]: unknown }[];
		[key: string]: unknown;
	}[];
}) {
	const { menuOpen } = useMenuStore();
	const year = new Date().getFullYear();
	const panelRef = useRef<HTMLDivElement>(null);
	const isVisibleRef = useRef(false);

	useEffect(() => {
		document.body.style.overflow = menuOpen ? "hidden" : "";
		return () => {
			document.body.style.overflow = "";
		};
	}, [menuOpen]);

	useEffect(() => {
		const el = panelRef.current;
		if (!el) return;

		if (menuOpen && !isVisibleRef.current) {
			isVisibleRef.current = true;
			gsap.killTweensOf(el);
			el.style.display = "flex";
			gsap.fromTo(
				el,
				{ opacity: 0, y: -12 },
				{ opacity: 1, y: 0, duration: DURATION, ease: EASE_OPEN },
			);
		} else if (!menuOpen && isVisibleRef.current) {
			isVisibleRef.current = false;
			gsap.killTweensOf(el);
			gsap.to(el, {
				opacity: 0,
				y: -8,
				duration: DURATION * 0.7,
				ease: EASE_CLOSE,
				onComplete: () => {
					el.style.display = "none";
				},
			});
		}
	}, [menuOpen]);

	return (
		<div
			ref={panelRef}
			className="rounded-t-md md:!hidden justify-between flex flex-col md:absolute top-[calc(var(--nav-height)+1.6rem)] h-[calc(100lvh-var(--nav-height))] left-0 pb-16 md:left-margin-1 md:right-margin-1 overflow-y-auto z-10 backdrop-blur-[32px] bg-white/80 shadow-glass-bright lg:right-auto right-0"
			style={{ display: "none" }}
		>
			<div>
				{(panels ?? data.navbar.panels).map((panel) => (
					<Accordion
						name="nav-panel"
						title={panel.label}
						key={panel.label}
						{...panel}
					>
						<div className="pt-16 px-16 flex flex-col gap-y-16 pb-20">
							<ContentSections
								sections={panel.sections}
								components={components}
							/>
						</div>
					</Accordion>
				))}
			</div>
			<div className="mt-64 px-16">
				<div className="text-12-mono uppercase font-mono">
					<div className="mb-32 opacity-50">&copy; Provable {year}</div>
					<a href="/">
						<img
							src="/branding/logo_gradient.svg"
							alt="Logo"
							className="w-full h-auto"
						/>
					</a>
				</div>
			</div>
		</div>
	);
}
