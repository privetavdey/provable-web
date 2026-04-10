import type { ContentfulImage } from "@/types/data";
import ArrowRight from "../ArrowRight";

interface ProductCardProps {
	heading: string;
	title?: string;
	blurb: string;
	href: string;
	background: ContentfulImage;
	image: ContentfulImage;
	imageClassName?: string;
	iconClassName?: string;
	productIcon: ContentfulImage;
}

export default function ProductCard({
	heading,
	title,
	blurb,
	href,
	background,
	image,
	imageClassName,
	iconClassName,
	productIcon,
}: ProductCardProps) {
	const Wrapper = href ? "a" : "div";

	return (
		<Wrapper
			href={href || undefined}
			className="group rounded-md overflow-hidden text-white relative h-280 lg:h-auto lg:min-h-300 lg:max-h-400 block"
		>
			<div className="absolute inset-0 z-2 p-24 flex flex-col justify-between">
				<div className="flex items-center gap-12">
					{productIcon && (
						<img
							className={iconClassName || "h-24 w-auto"}
							src={`/icons/${productIcon}.svg`}
							alt=""
						/>
					)}
					{heading && (
						<span className="font-bold text-[20px] lg:text-[28px] leading-none tracking-[-0.6px] lg:tracking-[-0.84px]">
							{heading}
						</span>
					)}
				</div>
				<div className="max-w-[55%]">
					{title && (
						<h3 className="font-bold text-[20px] lg:text-[24px] leading-[1.15] tracking-[-0.6px] lg:tracking-[-0.72px] text-balance">
							{title}
							<ArrowRight className="inline-block size-24 lg:size-32 align-middle ml-2 opacity-70 duration-200 ease-quad-out group-hover:opacity-100 group-hover:translate-x-2" />
						</h3>
					)}
					{blurb && (
						<p className="opacity-80 mt-12 text-[14px] leading-[1.3] tracking-[-0.14px]">
							{blurb}
						</p>
					)}
				</div>
			</div>
			<img
				className="absolute inset-0 z-1 size-full object-cover duration-300 ease-quad-out group-hover:scale-[1.03]"
				src={`/images/${background}`}
				alt=""
			/>
			{image && (
				<img
					className={`absolute z-2 h-auto object-contain duration-300 ease-quad-out group-hover:scale-[1.03] ${imageClassName || "right-24 top-24 w-[40%]"}`}
					src={`/images/${image}`}
					alt=""
				/>
			)}
		</Wrapper>
	);
}
