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
import gsap, { ScrollTrigger } from "@/lib/gsap";

export default function Navbar({
	featuredArticle,
}: {
	featuredArticle?: FeaturedArticleData | null;
}) {
	const el = useRef<HTMLDivElement>(null);
	const wrapperRef = useRef<HTMLDivElement>(null);
	const backdropRef = useRef<HTMLDivElement>(null);
	const { activePanel, setActivePanel } = useMenuStore();
	const pathname = usePathname();
	const forceDark = pathname.startsWith("/blog");
	const [isScrolledDown, setIsScrolledDown] = useState(forceDark);

	useEffect(() => {
		const wrapper = wrapperRef.current;
		if (!wrapper) return;

		if (forceDark) {
			setIsScrolledDown(true);
			gsap.set(wrapper, { position: "fixed", yPercent: 0 });
			return;
		}

		const trigger = ScrollTrigger.create({
			trigger: "body",
			start: () => `${window.innerHeight - 20}px top`,
			onEnter: () => {
				setIsScrolledDown(true);
				gsap.set(wrapper, { position: "fixed", yPercent: -100 });
				gsap.to(wrapper, {
					yPercent: 0,
					duration: 0.5,
					ease: "quint.out",
				});
			},
			onLeaveBack: () => {
				gsap.to(wrapper, {
					yPercent: -100,
					duration: 0.35,
					ease: "power2.inOut",
					onComplete: () => {
						setIsScrolledDown(false);
						gsap.set(wrapper, { position: "absolute", yPercent: 0 });
					},
				});
			},
		});

		return () => trigger.kill();
	}, [forceDark]);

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
				ref={wrapperRef}
				className={cx(
					"top-0 left-0 right-0 z-50",
					isScrolledDown ? "fixed" : "absolute",
				)}
				onMouseLeave={() => setActivePanel(null)}
			>
				<nav
					ref={el}
					className={cx(
						"text-12-mono tracking-[0.01em] duration-500 ease-quint-out uppercase font-mono py-16 px-margin-1 max-w-[1536px] mx-auto",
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
							<ul className="hidden lg:flex gap-24 uppercase -ml-15">
								{panels.map((panel, index) => (
									<NavDropdownItem
										key={panel.label}
										index={index}
										label={panel.label}
									/>
								))}
							</ul>
						</div>
						<div className="flex items-center gap-16 -mr-15">
							<a
								href={data.navbar.cta.href}
								className="hidden sm:flex relative items-center font-mono uppercase text-12-mono text-[1.1rem] md:text-[1.2rem] tracking-[0.01em] gap-8 px-16 py-8 group"
							>
								<div className="z-2 relative">{data.navbar.cta.label}</div>
								<ArrowRight className="size-16 z-2 relative" />
								<div className="from-black/72 opacity-0 bg-linear-to-b to-black/88 absolute inset-0 ease-quint-out scale-105 size-full z-1 duration-150 rounded-[1.2rem] backdrop-blur-[32px] group-hover:opacity-64 group-hover:!scale-100" />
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
