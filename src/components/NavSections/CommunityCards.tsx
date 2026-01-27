import type { ContentfulImage } from "@/types/data";
import ArrowRight from "../ArrowRight";

interface CardProps {
	href: string;
	logo: string;
	handle: string;
	heading: string;
	background: ContentfulImage;
}

interface CommunityCardsProps {
	cards: CardProps[];
}

const Card = ({
	href: _href,
	logo,
	handle,
	heading,
	background: _background,
}: CardProps) => {
	return (
		<li className="h-190 w-full md:aspect-[2.5/1] md:w-490 rounded-md relative overflow-hidden bg-black/5">
			<img
				className="absolute z-2 opacity-50 top-24 left-24 w-27 h-auto"
				src={`/icons/${logo}`}
				alt={heading}
			/>

			<div className="absolute z-2 left-24 right-24 bottom-24 flex gap-12 justify-between font-semibold">
				<div className="flex items-center gap-4">
					<h3>{heading}</h3>
					<ArrowRight className="size-20 opacity-50 -translate-y-1" />
				</div>
				{handle && <p>{handle}</p>}
			</div>
		</li>
	);
};

export default function CommunityCards({ cards }: CommunityCardsProps) {
	return (
		<ul className="flex flex-col gap-4">
			{cards.map((card) => (
				<Card key={card.href} {...card} />
			))}
		</ul>
	);
}
