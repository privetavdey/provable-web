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
	const { setActivePanel } = useMenuStore();
	const pathname = usePathname();
	const forceDark = pathname.startsWith("/blog");
	const [isScrolledDown, setIsScrolledDown] = useState(forceDark);

	useEffect(() => {
		if (forceDark) {
			setIsScrolledDown(true);
			return;
		}
		const onScroll = () => {
			const isScrolledPastHero = window.scrollY > window.innerHeight - 20;
			setIsScrolledDown(isScrolledPastHero);
		};

		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, [forceDark]);

	const updateNavHeight = () => {
		setCssVariable("--nav-height", `${el.current?.offsetHeight}px`);
	};

	useResize(updateNavHeight);
	useEffect(updateNavHeight, []);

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
		// biome-ignore lint/a11y/noStaticElementInteractions: wrapper needs onMouseLeave for nav dropdown
		<div
			className="fixed top-0 left-0 right-0 z-50"
			onMouseLeave={() => setActivePanel(null)}
		>
			<nav
				ref={el}
				className={cx(
					"text-12-mono duration-500 ease-quint-out uppercase font-mono py-18 px-margin-1 grid-contain max-w-[1536px] mx-auto",
					isScrolledDown ? " text-black" : "text-white",
				)}
			>
				<div className="flex justify-between items-center">
					<div className="flex items-center gap-24">
						<a href="/"><LogoMark className="w-20 h-auto" /></a>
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
							className="hidden sm:flex items-center font-mono uppercase text-12-mono gap-8"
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
	);
}
