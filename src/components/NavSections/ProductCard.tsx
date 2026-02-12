import type { ContentfulImage } from "@/types/data";

interface ProductCardProps {
	heading: string;
	title?: string;
	blurb: string;
	href: string;
	background: ContentfulImage;
	image: ContentfulImage;
	productIcon: ContentfulImage;
}

export default function ProductCard({
	heading,
	title,
	blurb,
	href,
	background,
	image,
	productIcon,
}: ProductCardProps) {
	const Wrapper = href ? "a" : "div";

	return (
		<Wrapper
			href={href || undefined}
			className="rounded-md overflow-hidden text-white relative h-280 md:h-auto md:min-h-300 md:max-h-400 block"
		>
			<div className="absolute inset-0 z-2 p-24 flex flex-col justify-between">
				<div className="flex items-center gap-8">
					{productIcon && (
						<img
							className="h-24 w-auto"
							src={`/icons/${productIcon}.svg`}
							alt=""
						/>
					)}
					{heading && <span className="font-bold text-18">{heading}</span>}
				</div>
				<div className="max-w-[55%]">
					{title && (
						<h3 className="font-bold text-24 md:text-28 leading-[1.15]">
							{title}
						</h3>
					)}
					{blurb && (
						<p className="opacity-80 mt-12 text-14 leading-[1.4]">{blurb}</p>
					)}
				</div>
			</div>
			<img
				className="absolute inset-0 z-1 size-full object-cover"
				src={`/images/${background}`}
				alt=""
			/>
			{image && (
				<img
					className="absolute right-0 top-1/2 -translate-y-[40%] z-2 w-[55%] h-auto object-contain"
					src={`/images/${image}`}
					alt=""
				/>
			)}
		</Wrapper>
	);
}
