import Slice from "@/components/Slice";
import type { ContentfulImage, Link } from "@/types/data";
import Button from "../Button";

interface BannerGridItemProps {
	heading: string;
	description: string;
	background: ContentfulImage;
	icon: string;
	cta: Link;
}

interface BannerGridProps {
	items: BannerGridItemProps[];
}

const BannerGridItem = ({
	heading,
	description,
	icon,
	background,
	cta,
}: BannerGridItemProps) => {
	return (
		<div className="flex flex-col items-start gap-20 md:gap-28">
			<img
				className="w-full aspect-[1/.49] md:aspect-[1/.29] rounded-lg overflow-hidden object-cover"
				src={background}
				alt=""
			/>
			<div className="flex items-center gap-12 md:gap-16 lg:pr-95">
				{icon && (
					<img src={icon} alt={heading} className="w-24 md:w-32 h-auto" />
				)}
				{heading && <h3 className="lg:text-32 text-24 font-bold">{heading}</h3>}
			</div>
			{description && (
				<p className="lg:text-16 text-14 mt-8 lg:pr-95 font-medium opacity-65">
					{description}
				</p>
			)}
			{cta?.label && <Button {...cta} variant="outline" />}
		</div>
	);
};

const BannerGrid = ({ items }: BannerGridProps) => {
	return (
		<Slice className="pt-60 lg:pt-120">
			<div className="grid grid-cols-1 md:grid-cols-2 gap-y-80 gap-24">
				{items.map((item) => (
					<BannerGridItem key={item.heading} {...item} />
				))}
			</div>
		</Slice>
	);
};

export default BannerGrid;
