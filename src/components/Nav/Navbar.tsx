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

export default function Navbar({
	featuredArticle,
}: {
	featuredArticle?: FeaturedArticleData | null;
}) {
	const el = useRef<HTMLDivElement>(null);
	const backdropRef = useRef<HTMLDivElement>(null);
	const { activePanel, setActivePanel } = useMenuStore();
	const pathname = usePathname();
	const forceDark = pathname.startsWith("/blog");
	const [isScrolledDown, setIsScrolledDown] = useState(forceDark);
	const [showNav, setShowNav] = useState(forceDark);

	useEffect(() => {
		if (forceDark) {
			setIsScrolledDown(true);
			setShowNav(true);
			return;
		}
		const onScroll = () => {
			const isScrolledPastHero = window.scrollY > window.innerHeight - 20;
			setIsScrolledDown(isScrolledPastHero);
			if (!isScrolledPastHero) {
				setShowNav(false);
			}
		};

		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, [forceDark]);

	// Two-frame delay: first render with -translate-y-full, then animate to translate-y-0
	useEffect(() => {
		if (!isScrolledDown || forceDark) return;
		const raf = requestAnimationFrame(() => {
			setShowNav(true);
		});
		return () => cancelAnimationFrame(raf);
	}, [isScrolledDown, forceDark]);

	const updateNavHeight = () => {
		setCssVariable("--nav-height", `${el.current?.offsetHeight}px`);
	};

	useResize(updateNavHeight);
	useEffect(updateNavHeight, []);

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
				className="fixed inset-0 z-40 backdrop-blur-[12px] bg-black/10 pointer-events-none"
				style={{ display: "none", opacity: 0 }}
			/>
			{/* biome-ignore lint/a11y/noStaticElementInteractions: wrapper needs onMouseLeave for nav dropdown */}
			<div
				className={cx(
					"top-0 left-0 right-0 z-50",
					isScrolledDown ? "fixed duration-500 ease-quint-out" : "absolute",
					isScrolledDown && !showNav
						? "-translate-y-full"
						: "translate-y-0",
				)}
				onMouseLeave={() => setActivePanel(null)}
			>
				<nav
					ref={el}
					className={cx(
						"text-12-mono duration-500 ease-quint-out uppercase font-mono font-bold tracking-[0.36px] py-18 px-margin-1 grid-contain max-w-[1536px] mx-auto",
						isScrolledDown ? "text-black" : "text-white",
					)}
				>
					<div className="flex justify-between items-center">
						<div className="flex items-center gap-24">
							{isScrolledDown && (
								<a href="/">
									<LogoMark className="w-20 h-auto" />
								</a>
							)}
							<ul className="hidden lg:flex gap-16 uppercase">
								{panels.map((panel, index) => (
									<NavDropdownItem
										key={panel.label}
										index={index}
										label={panel.label}
									/>
								))}
							</ul>
						</div>
						<div className="flex items-center gap-16">
							<a
								href={data.navbar.cta.href}
								className="hidden sm:flex items-center font-mono uppercase text-12-mono tracking-[0.12px] gap-8"
							>
								<div>{data.navbar.cta.label}</div>
								<ArrowRight className="size-16 -translate-y-1" />
							</a>
							<MenuButton isScrolledDown={isScrolledDown} />
						</div>
					</div>
					<div
						className={cx(
							"absolute curtain inset-0 duration-500 ease-quint-out -z-1 size-full backdrop-blur-[32px] from-[#f4f4f4]/0 to-[#f4f4f4]/74",
							styles.curtain,
							isScrolledDown ? "opacity-100" : "opacity-0",
						)}
					/>
				</nav>
				<NavDropdownContainer
					backdropRef={backdropRef}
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
			</div>
		</>
	);
}
