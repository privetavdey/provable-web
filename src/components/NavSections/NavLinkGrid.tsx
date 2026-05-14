import cx from "classix";
import LinkGridItem from "../LinkGridItem";
import LineRow from "../LineRow";
import ArrowRight from "../ArrowRight";
import FeaturedArticle from "../Nav/FeaturedArticle";
import type { ContentfulImage } from "@/types/data";

interface NavLinkGridProps {
	heading: string;
	icon?: string;
	blurb: string;
	href: string;
	size: "large" | "small";
	borderLeft?: boolean;
	hideHeader?: boolean;
	itemSpacing?: "default" | "compact";
	links: {
		label: string;
		description: string;
		href: string;
		blurb: string;
		icon: string;
	}[];
	featured: {
		href: string;
		category: string;
		thumbnail: ContentfulImage;
		title: string;
	};
}

const getIconSrc = (icon: string) =>
	icon.startsWith("/") ? icon : `/icons/${icon}.svg`;

export default function NavLinkGrid({
	heading,
	icon,
	links,
	blurb,
	href,
	featured,
	borderLeft = false,
	hideHeader = false,
	itemSpacing = "default",
	size = "small",
}: NavLinkGridProps) {
	const HeadingWrapper = href ? "a" : "div";

	return (
		<div
			className={cx(
				"flex flex-col pb-16 lg:pb-0 justify-between h-full",
				hideHeader ? "lg:px-8 lg:pb-8 lg:pt-0" : "lg:p-8",
				borderLeft &&
					"lg:pl-16 lg:relative lg:before:absolute lg:before:left-0 lg:before:top-[16px] lg:before:bottom-0 lg:before:w-px lg:before:bg-black/10",
				featured && "lg:min-h-[320px]",
			)}
		>
			{!hideHeader && (heading || blurb) && (
				<div className="mb-20 lg:mb-24 lg:pt-8 lg:px-16">
					{heading && (
						<HeadingWrapper
							className="flex items-center gap-8"
							href={href || undefined}
						>
							{icon ? (
								<img
									src={getIconSrc(icon)}
									alt={heading}
									className={cx(
										"w-auto opacity-64",
										icon.startsWith("/") ? "h-auto" : "h-[15px]",
									)}
								/>
							) : (
								<h3 className={cx("font-bold", !href && "opacity-64")}>
									{heading}
								</h3>
							)}
							{href && (
								<ArrowRight className="size-20 opacity-50 duration-150 ease-quad-out group-hover:translate-x-2 group-hover:opacity-80" />
							)}
						</HeadingWrapper>
					)}
					{blurb && <p className="opacity-65 text-14 mt-4">{blurb}</p>}
					<LineRow count={40} className="mt-24 !opacity-15" theme="dark" />
				</div>
			)}
			<ul
				className={cx(
					"grid",
					size === "large" && "grid-cols-1 lg:grid-cols-2",
					size === "small" && "grid-cols-1",
				)}
			>
				{links?.length > 0 &&
					!featured &&
					links.map((link) => (
						<LinkGridItem
							key={link.label}
							{...link}
							variant="horizontal"
							spacing={itemSpacing}
							disableStagger
							disableAnimation
						/>
					))}
			</ul>
			{featured && <FeaturedArticle {...featured} />}
		</div>
	);
}
