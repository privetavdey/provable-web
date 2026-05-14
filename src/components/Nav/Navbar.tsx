"use client";

import data from "@/lib/data";
import useResize from "@/lib/hooks/useResize";
import { setCssVariable } from "@/utils/css";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import ArrowRight from "../ArrowRight";
import MenuButton from "./MenuButton";
import cx from "classix";
import NavLinkGrid from "../NavSections/NavLinkGrid";
import ContentSections from "../ContentSections";
import NavDropdownContainer from "./NavDropdownContainer";
import LogoMark from "../LogoMark";
import styles from "./navbar.module.css";
import ProductCard from "../NavSections/ProductCard";
import NavDropdownItem from "./NavDropdownItem";
import CommunityCards from "../NavSections/CommunityCards";
import LargeImageCard from "../NavSections/LargeImageCard";
import MobileNavPanel from "./MobileNavPanel";
import { useMenuStore } from "@/stores/menuStore";
import type { FeaturedArticleData } from "@/lib/blog";
import { ScrollTrigger } from "@/lib/gsap";

const NAV_CLOSE_DELAY_MS = 140;

export default function Navbar({
	featuredArticle,
}: {
	featuredArticle?: FeaturedArticleData | null;
}) {
	const el = useRef<HTMLDivElement>(null);
	const backdropRef = useRef<HTMLDivElement>(null);
	const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
	const { activePanel, setActivePanel } = useMenuStore();
	const pathname = usePathname();
	const forceDark = pathname.startsWith("/blog");
	const [isScrolledDown, setIsScrolledDown] = useState(forceDark);
	const [isLogoVisible, setIsLogoVisible] = useState(forceDark);

	useEffect(() => {
		if (forceDark) {
			setIsScrolledDown(true);
			return;
		}

		setIsScrolledDown(window.scrollY >= window.innerHeight - 20);

		const trigger = ScrollTrigger.create({
			trigger: "body",
			start: () => `${window.innerHeight - 20}px top`,
			onEnter: () => setIsScrolledDown(true),
			onLeaveBack: () => setIsScrolledDown(false),
		});

		return () => trigger.kill();
	}, [forceDark]);

	useEffect(() => {
		if (forceDark) {
			setIsLogoVisible(true);
			return;
		}

		const wordmark = document.querySelector<HTMLElement>(
			"[data-hero-wordmark]",
		);

		if (!wordmark) {
			setIsLogoVisible(window.scrollY >= window.innerHeight - 20);

			const fallbackTrigger = ScrollTrigger.create({
				trigger: "body",
				start: () => `${window.innerHeight - 20}px top`,
				onEnter: () => setIsLogoVisible(true),
				onLeaveBack: () => setIsLogoVisible(false),
			});

			return () => fallbackTrigger.kill();
		}

		const updateLogoVisibility = () => {
			setIsLogoVisible(wordmark.getBoundingClientRect().bottom <= 0);
		};

		const trigger = ScrollTrigger.create({
			trigger: wordmark,
			start: "bottom top",
			onEnter: updateLogoVisibility,
			onLeaveBack: updateLogoVisibility,
			onRefresh: updateLogoVisibility,
			invalidateOnRefresh: true,
		});

		updateLogoVisibility();
		window.addEventListener("scroll", updateLogoVisibility, { passive: true });
		window.addEventListener("resize", updateLogoVisibility);

		return () => {
			trigger.kill();
			window.removeEventListener("scroll", updateLogoVisibility);
			window.removeEventListener("resize", updateLogoVisibility);
		};
	}, [forceDark]);

	const updateNavHeight = () => {
		setCssVariable("--nav-height", `${el.current?.offsetHeight}px`);
	};

	useResize(updateNavHeight);
	useEffect(updateNavHeight, []);

	const clearCloseTimer = () => {
		if (!closeTimerRef.current) return;
		clearTimeout(closeTimerRef.current);
		closeTimerRef.current = null;
	};

	const scheduleClose = () => {
		clearCloseTimer();
		closeTimerRef.current = setTimeout(() => {
			closeTimerRef.current = null;
			setActivePanel(null);
		}, NAV_CLOSE_DELAY_MS);
	};

	useEffect(() => {
		return () => {
			if (!closeTimerRef.current) return;
			clearTimeout(closeTimerRef.current);
			closeTimerRef.current = null;
		};
	}, []);

	useEffect(() => {
		if (activePanel !== null) {
			document.body.style.overflow = "hidden";
		} else {
			document.body.style.overflow = "";
		}
		return () => {
			document.body.style.overflow = "";
		};
	}, [activePanel]);

	const panelComponents = {
		linkGrid: NavLinkGrid,
		productCard: ProductCard,
		communityCards: CommunityCards,
		largeImageCard: LargeImageCard,
	};

	const panels = data.navbar.panels.map((panel) => {
		if (!featuredArticle || panel.label !== "Updates") return panel;
		return {
			...panel,
			sections: panel.sections.map((section) => {
				if (section._type !== "linkGrid" || !("featured" in section))
					return section;
				return { ...section, featured: featuredArticle };
			}),
		};
	});

	return (
		<>
			<div
				ref={backdropRef}
				className="fixed inset-0 z-[900] backdrop-blur-[12px] bg-black/10 pointer-events-none"
				style={{ display: "none", opacity: 0 }}
			/>
			{/* biome-ignore lint/a11y/noStaticElementInteractions: wrapper owns nav hover boundary for desktop dropdowns */}
			<div
				className="fixed top-0 left-0 right-0 z-[1000] isolate"
				onMouseEnter={clearCloseTimer}
				onMouseLeave={scheduleClose}
			>
				<div
					className={cx(
						"absolute curtain inset-x-0 top-0 z-10 w-full duration-500 ease-quint-out pointer-events-none",
						styles.curtain,
						isScrolledDown ? styles.curtainScrolled : styles.curtainHero,
					)}
				/>
				<NavDropdownContainer
					backdropRef={backdropRef}
					onPanelMouseEnter={clearCloseTimer}
					onPanelMouseLeave={scheduleClose}
					panels={panels.map((panel) => (
						<ContentSections
							key={panel.label}
							sections={panel.sections}
							components={panelComponents}
						/>
					))}
					panelGridClassNames={panels.map(
						(panel) => (panel as { gridClassName?: string }).gridClassName,
					)}
				/>
				<MobileNavPanel components={panelComponents} panels={panels} />
				<nav
					ref={el}
					className={cx(
						"relative z-50 isolate text-12-mono tracking-[0.01em] duration-500 ease-quint-out uppercase font-mono py-12 px-margin-1 max-w-[1536px] mx-auto",
						isScrolledDown ? "text-black" : "text-white",
					)}
				>
					<div className="flex justify-between items-center">
						<div className="flex items-center">
							<a
								href="/"
								aria-label="Provable home"
								tabIndex={isLogoVisible ? undefined : -1}
								className={cx(
									"block shrink-0 transition-all duration-500 ease-quint-out will-change-[width,margin,opacity,translate]",
									isLogoVisible
										? "w-20 mr-24 translate-x-0 opacity-100"
										: "w-0 mr-0 -translate-x-16 opacity-0 pointer-events-none",
								)}
							>
								<LogoMark className="w-20 h-auto" />
							</a>
							<ul
								className="hidden lg:flex gap-4 uppercase -ml-15"
								onMouseEnter={clearCloseTimer}
								onMouseLeave={scheduleClose}
							>
								{panels.map((panel, index) => (
									<NavDropdownItem
										key={panel.label}
										index={index}
										isScrolledDown={isScrolledDown}
										label={panel.label}
									/>
								))}
							</ul>
						</div>
						<div className="flex items-center gap-8 sm:gap-16 lg:-mr-15">
							<a
								href={data.navbar.cta.href}
								className="flex uppercase relative isolate items-center group duration-150 pl-12 pr-8 pt-6 pb-7 ease-quad-out gap-2"
							>
								<div className="z-10 translate-y-1 relative">
									{data.navbar.cta.label}
								</div>
								<ArrowRight
									className={cx(
										"size-16 z-10 relative duration-150 ease-quint-out",
										isScrolledDown ? "text-black/50" : "text-white/50",
									)}
								/>
								<div
									className={cx(
										"opacity-0 absolute inset-0 ease-quint-out scale-105 size-full z-0 duration-150 rounded-[1.2rem] group-hover:opacity-100 group-hover:!scale-100",
										isScrolledDown ? "bg-black/12" : "bg-white/16",
									)}
								/>
							</a>
							<MenuButton isScrolledDown={isScrolledDown} />
						</div>
					</div>
				</nav>
			</div>
		</>
	);
}
