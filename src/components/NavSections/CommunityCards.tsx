import type { ContentfulImage } from "@/types/data";
import ArrowRight from "../ArrowRight";

interface CardProps {
	type?: string;
	href: string;
	logo: string;
	handle: string;
	heading: string;
	background: ContentfulImage;
}

interface CommunityCardsProps {
	cards: CardProps[];
}

const hoverColors: Record<string, string> = {
	x: "bg-[#1d9bf0]",
	discord: "bg-[#5865F2]",
};

const Card = ({ type, href, logo, handle, heading, background }: CardProps) => {
	const hoverBg = hoverColors[type || ""] || "bg-black/20";
	return (
		<li className="lg:flex-1 flex">
			<a
				href={href}
				className="group block h-150 w-full lg:h-auto rounded-md relative overflow-hidden bg-black/5"
			>
				<div
					className={`absolute inset-0 z-1 ${hoverBg} opacity-0 group-hover:opacity-100 duration-200 ease-quad-out`}
				/>
				{background && (
					<img
						className="absolute inset-0 size-full object-cover duration-200 ease-quad-out group-hover:opacity-0"
						src={background}
						alt=""
					/>
				)}
				<img
					className="absolute z-2 opacity-50 top-24 left-24 w-27 h-auto duration-200 ease-quad-out group-hover:brightness-0 group-hover:invert group-hover:opacity-80"
					src={`/icons/${logo}`}
					alt={heading}
				/>

				<div className="absolute z-2 left-24 right-24 bottom-24 flex flex-col gap-8 duration-200 ease-quad-out group-hover:text-white">
					<div className="flex items-center gap-4">
						<h3>{heading}</h3>
						<ArrowRight className="size-20 opacity-50 -translate-y-1 duration-200 ease-quad-out group-hover:opacity-80" />
					</div>
					{handle && (
						<p className="text-12-mono font-mono uppercase opacity-50 duration-200 ease-quad-out group-hover:opacity-80">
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
		<ul className="lg:ml-[10%] flex flex-col gap-4 h-full">
			{cards.map((card) => (
				<Card key={card.href} {...card} />
			))}
		</ul>
	);
}
