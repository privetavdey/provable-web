"use client";

import LineRow from "@/components/LineRow";
import AboutTableItemWrapper from "./AboutTableItemWrapper";
import cx from "classix";
import styles from "./logo-row.module.css";
import { Resizer } from "@/lib/resize";
import { useState } from "react";
import useResize from "@/lib/hooks/useResize";
import type { ContentfulImage } from "@/types/data";
import { useAnimateAlpha } from "@/lib/animation/animateAlpha";

interface LogoRowProps {
	subhead: string;
	logos: { src: ContentfulImage; name: string; height?: number }[];
}

const Logo = ({
	src,
	name,
	height,
	isLast,
	isInUnfinishedRow,
	index,
}: {
	src: string;
	name: string;
	height?: number;
	isLast: boolean;
	isInUnfinishedRow: boolean;
	index: number;
}) => {
	const { ref } = useAnimateAlpha({
		animation: {
			duration: 1.2,
			ease: "power2.out",
			delay: 0.1,
		},
		intersection: {
			threshold: 0.1,
			triggerOnce: true,
		},
		stagger: {
			enabled: true,
			groupThreshold: 500,
			staggerAmount: 0.08,
		},
	});

	return (
		<li
			ref={ref as React.RefObject<HTMLLIElement>}
			data-logo
			data-last={isLast}
			data-unfinished-row={isInUnfinishedRow}
			className="relative lg:!mb-0 md:not-last:mb-48 group after:absolute after:block after:top-0 after:-left-0 after:bottom-0 overflow-hidden after:w-1 after:h-full after:bg-[#DCDCDC] w-full h-130 flex-center"
		>
			<img
				src={`/images/about/logos/${src}`}
				alt={`${name} logo`}
				className="w-auto object-contain max-w-[70%] mx-auto"
				style={{ height: height || 30 }}
			/>
			<LineRow
				count={15}
				className={cx(
					"!absolute [&_div]:bg-black/20 bottom-0 px-20 left-0 right-0",
					isInUnfinishedRow ? "lg:bottom-0" : "",
				)}
			/>
			<LineRow
				count={15}
				className={cx(
					"!absolute [&_div]:bg-black/20 top-0 px-20 left-0 right-0 ",
					index < 2 ? "block lg:hidden" : "hidden",
				)}
			/>
		</li>
	);
};

export default function LogoRow({ logos, subhead }: LogoRowProps) {
	const [perRow, setPerRow] = useState(4);

	const itemsInLastRow = logos.length % perRow || perRow;
	const hasUnfinishedRow = logos.length % perRow !== 0;

	useResize(() => {
		setPerRow(Resizer.isMobile ? 2 : 4);
	});

	return (
		<AboutTableItemWrapper heading={subhead}>
			<ul
				className={cx(
					"grid w-full grid-cols-2 md:pb-0 pb-48 md:grid-cols-4",
					styles["logo-row"],
				)}
			>
				{logos.map((logo, index) => {
					const isInLastRow = index >= logos.length - itemsInLastRow;

					return (
						<Logo
							key={logo.src}
							{...logo}
							isLast={isInLastRow}
							index={index}
							isInUnfinishedRow={hasUnfinishedRow && isInLastRow}
						/>
					);
				})}
			</ul>
		</AboutTableItemWrapper>
	);
}
