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
	productIcon?: ContentfulImage;
	productLogo?: ContentfulImage;
	logoClassName?: string;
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
	productLogo,
	logoClassName,
}: ProductCardProps) {
	const Wrapper = href ? "a" : "div";
	const imageSrc = (src: ContentfulImage) =>
		src.startsWith("/") ? src : `/images/${src}`;

	return (
		<Wrapper
			href={href || undefined}
			className="group rounded-md overflow-hidden text-white relative h-280 lg:h-auto lg:min-h-[330px] lg:min-w-[500px] lg:max-h-400 block"
		>
			<div className="absolute inset-0 z-2 p-24 flex flex-col justify-between">
				<div className="flex items-center gap-12">
					{productLogo ? (
						<img
							className={logoClassName || "block h-auto w-auto"}
							src={imageSrc(productLogo)}
							alt={heading}
						/>
					) : productIcon ? (
						<img
							className={iconClassName || "h-24 w-auto"}
							src={`/icons/${productIcon}.svg`}
							alt=""
						/>
					) : null}
					{heading && !productLogo && (
						<span className="font-bold text-[20px] lg:text-[28px] leading-none tracking-[-0.6px] lg:tracking-[-0.84px]">
							{heading}
						</span>
					)}
				</div>
				<div className="max-w-[55%]">
					{title && (
						<h5 className="text-20 text-balance">
							{title}
							<ArrowRight className="inline-block size-24 align-middle ml-2 opacity-70 duration-200 ease-quad-out group-hover:opacity-100 group-hover:translate-x-2" />
						</h5>
					)}
					{blurb && (
						<p className="opacity-80 mt-12 text-[14px] leading-[1.3] tracking-[-0.14px] whitespace-pre-line">
							{blurb}
						</p>
					)}
				</div>
			</div>
			<img
				className="absolute inset-0 z-1 size-full object-cover duration-300 ease-quad-out group-hover:scale-[1.03]"
				src={imageSrc(background)}
				alt=""
			/>
			{image && (
				<img
					className={`absolute z-2 h-auto object-contain duration-300 ease-quad-out group-hover:scale-[1.03] ${imageClassName || "right-24 top-24 w-[40%]"}`}
					src={imageSrc(image)}
					alt=""
				/>
			)}
		</Wrapper>
	);
}
