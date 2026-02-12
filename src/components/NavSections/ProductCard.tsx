import type { ContentfulImage } from "@/types/data";
import Button from "../Button";

interface ProductCardProps {
	heading: string;
	blurb: string;
	href: string;
	background: ContentfulImage;
	image: ContentfulImage;
	productIcon: ContentfulImage;
}

export default function ProductCard({
	heading,
	blurb,
	href,
	background,
	image,
	productIcon,
}: ProductCardProps) {
	return (
		<div className="rounded-md overflow-hidden text-white relative h-280 md:h-auto md:min-h-300 md:max-h-400 md:w-490">
			{href && (
				<Button
					iconClassName="!size-20"
					variant="glass"
					className="absolute z-5 !size-32 !flex-center !p-0 right-24 top-24"
					href={href}
				/>
			)}

			<div className="absolute items-start z-2 left-24 flex justify-between flex-col top-24 md:bottom-24">
				{productIcon && (
					<img
						className="h-24 w-auto"
						src={`/icons/${productIcon}.svg`}
						alt=""
					/>
				)}
				<div>
					{heading && (
						<h3 className="font-bold text-24 md:mt-0 mt-20 md:text-28 lg:w-[8ch]">
							{heading}
						</h3>
					)}
					{blurb && (
						<p className="opacity-88 lg:w-[25ch] md:pr-0 pr-40 mt-12 text-14">
							{blurb}
						</p>
					)}
				</div>
			</div>
			<img
				className="absolute inset-0 z-1 size-full object-cover"
				src={`/images/${background}`}
				alt=""
			/>
			<img
				className="absolute left-1/2 md:translate-x-0 -translate-x-1/2 md:left-auto md:right-32 z-2 w-200 h-auto bottom-0 object-cover"
				src={`/images/${image}`}
				alt=""
			/>
		</div>
	);
}
