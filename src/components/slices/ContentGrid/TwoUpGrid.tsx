"use client";

import ArrowRight from "@/components/ArrowRight";
import Slice from "@/components/Slice";
import type { ContentfulImage } from "@/types/data";
import { useAnimateAlpha } from "@/lib/animation/animateAlpha";
import { useAnimateColorText } from "@/lib/animation/animateColorText";

interface CardProps {
	heading: string;
	icon: string;
	backgroundImage: ContentfulImage;
	href: string;
	subtext?: string;
}

const Card = ({ heading, icon, backgroundImage, href, subtext }: CardProps) => {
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
			className="relative bg-black/4 rounded-md overflow-hidden w-full aspect-[1/.82] md:aspect-auto md:h-270 md:w-auto"
		>
			<img
				src={`/icons/${icon}.svg`}
				className="absolute top-24 left-24 z-1 w-29 h-auto"
				alt={heading}
			/>
			<a href={href}>
				<div className="absolute bottom-24 left-24 right-24 flex justify-between items-center z-1">
					<div>
						<div className="flex items-center gap-5">
							<h3 className="text-24 lg:text-28 font-bold">{heading}</h3>
							<ArrowRight className="size-24 opacity-48 duration-150 ease-quad-out group-hover:translate-x-2 group-hover:opacity-80" />
						</div>
						<p className="text-12-mono mt-16 opacity-64">{subtext}</p>
					</div>
					{/* <Button variant="glass" className="!py-6 !px-14" /> */}
				</div>
				<img
					className="w-full h-full object-cover"
					src={backgroundImage}
					alt=""
				/>
			</a>
		</li>
	);
};

export default function TwoUpGrid({
	heading,
	cards,
}: {
	heading: string;
	cards: CardProps[];
}) {
	const { ref } = useAnimateColorText({
		animation: {
			duration: 0.1,
			ease: "expo.out",
			stagger: 0.01,
			delay: 0.2,
			color: "#957BFE",
		},
		intersection: {
			threshold: 0.1,
			triggerOnce: true,
		},
	});

	return (
		<Slice className="pt-80 md:pt-150 pb-96">
			<h2
				ref={ref as React.RefObject<HTMLHeadingElement>}
				className="text-28 mb-24 lg:mb-48 lg:text-48 font-bold"
			>
				{heading}
			</h2>
			<ul className="grid grid-cols-1 lg:grid-cols-2 gap-16">
				{cards.map((card) => (
					<Card key={card.heading} {...card} />
				))}
			</ul>
		</Slice>
	);
}
