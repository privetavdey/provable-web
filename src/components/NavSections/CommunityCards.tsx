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

const Card = ({ href, logo, handle, heading, background }: CardProps) => {
	return (
		<li>
			<a
				href={href}
				className="block h-150 w-full md:h-auto md:aspect-[2.5/1] rounded-md relative overflow-hidden bg-black/5"
			>
				{background && (
					<img
						className="absolute inset-0 size-full object-cover"
						src={background}
						alt=""
					/>
				)}
				<img
					className="absolute z-2 opacity-50 top-24 left-24 w-27 h-auto"
					src={`/icons/${logo}`}
					alt={heading}
				/>

				<div className="absolute z-2 left-24 right-24 bottom-24 flex flex-col gap-8">
					<div className="flex items-center gap-4 font-semibold">
						<h3>{heading}</h3>
						<ArrowRight className="size-20 opacity-50 -translate-y-1" />
					</div>
					{handle && (
						<p className="text-12-mono font-mono uppercase opacity-50">
							{handle}
						</p>
					)}
				</div>
			</a>
		</li>
	);
};

export default function CommunityCards({ cards }: CommunityCardsProps) {
	return (
		<ul className="md:ml-[10%] flex flex-col gap-4">
			{cards.map((card) => (
				<Card key={card.href} {...card} />
			))}
		</ul>
	);
}
