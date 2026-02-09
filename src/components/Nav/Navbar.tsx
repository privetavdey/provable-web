"use client";

import data from "@/lib/data";
import useResize from "@/lib/hooks/useResize";
import { setCssVariable } from "@/utils/css";
import { useEffect, useRef, useState } from "react";
import ArrowRight from "../ArrowRight";
import MenuButton from "./MenuButton";
import cx from "classix";
import NavLinkGrid from "../NavSections/NavLinkGrid";
import ContentSections from "../ContentSections";
import NavPanelWrapper from "./NavPanelWrapper";
import { useLenis } from "lenis/react";
import { screen } from "@/lib/screen";
import LogoMark from "../LogoMark";
import styles from "./navbar.module.css";
import ProductCard from "../NavSections/ProductCard";
import NavDropdownItem from "./NavDropdownItem";
import CommunityCards from "../NavSections/CommunityCards";
import LargeImageCard from "../NavSections/LargeImageCard";
import MobileNavPanel from "./MobileNavPanel";
import { useMenuStore } from "@/stores/menuStore";

export default function Navbar() {
	const el = useRef<HTMLDivElement>(null);
	const { setActivePanel } = useMenuStore();
	const lenis = useLenis();
	const [isScrolledDown, setIsScrolledDown] = useState(false);

	useEffect(() => {
		lenis?.on("scroll", (d) => {
			const windowHeight = screen.height;
			const isScrolledPastHero = d.animatedScroll > windowHeight - 20;

			if (isScrolledPastHero) {
				if (isScrolledDown) return;
				setIsScrolledDown(true);
			} else {
				if (!isScrolledDown) return;
				setIsScrolledDown(false);
			}
		});
	});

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

	return (
		<div className="fixed top-0 left-0 right-0 z-50" onMouseLeave={() => setActivePanel(null)}>
			<nav
				ref={el}
				className={cx(
					"text-12-mono duration-500 ease-quint-out uppercase font-mono py-18 px-margin-1 grid-contain ",
					isScrolledDown ? " text-black" : "text-white",
				)}
			>
				<div className="flex justify-between items-center">
					<div className="flex items-center gap-24">
						<LogoMark className="w-20 h-auto" />
						<ul className="hidden md:flex gap-16 uppercase">
							{data.navbar.panels.map((panel, index) => (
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
							className="flex items-center font-mono uppercase text-12-mono gap-8"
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
			<div className="grid-contain rounded-md bg-white/80 md:bg-transparent md:px-margin-1 overflow-y-auto h-screen md:h-auto md:overflow-y-visible hidden md:block">
				{data.navbar.panels.map((panel, index) => (
					<NavPanelWrapper key={panel.label} {...panel} index={index}>
						<ContentSections
							sections={panel.sections}
							components={panelComponents}
						/>
					</NavPanelWrapper>
				))}
			</div>
			<MobileNavPanel components={panelComponents} />
		</div>
	);
}
