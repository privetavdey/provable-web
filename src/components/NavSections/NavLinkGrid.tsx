import cx from "classix";
import LinkGridItem from "../LinkGridItem";
import LineRow from "../LineRow";
import ArrowRight from "../ArrowRight";
import FeaturedArticle from "../Nav/FeaturedArticle";
import type { ContentfulImage } from "@/types/data";

interface NavLinkGridProps {
	heading: string;
	blurb: string;
	href: string;
	size: "large" | "small";
	fullWidth?: boolean;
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

export default function NavLinkGrid({
	heading,
	links,
	blurb,
	href,
	featured,
	fullWidth,
	size = "small",
}: NavLinkGridProps) {
	const HeadingWrapper = href ? "a" : "div";

	return (
		<div
			className={cx(
				"md:p-8 border-b border-b-black/8 md:border-b-0 flex flex-col",
				fullWidth && "lg:col-span-full",
				featured && "justify-between",
			)}
		>
			{(heading || blurb) && (
				<div className="mb-20 md:mb-58 md:pt-8 md:px-16">
					{heading && (
						<HeadingWrapper
							className="flex items-center gap-8"
							href={href || undefined}
						>
							<h3 className="font-bold">{heading}</h3>
							{href && (
								<ArrowRight className="size-20 opacity-50 -translate-y-1" />
							)}
						</HeadingWrapper>
					)}
					{blurb && (
						<p className="hidden md:block opacity-65 text-14 mt-8">{blurb}</p>
					)}
					<div className="hidden md:block">
						<LineRow
							count={size === "large" ? 40 : 40}
							className="mt-24 !opacity-15"
							theme="dark"
						/>
					</div>
				</div>
			)}
			<ul
				className={cx(
					"grid",
					size === "large" && "grid-cols-1 md:grid-cols-2 lg:grid-cols-2",
					size === "small" && "grid-cols-1",
				)}
			>
				{links?.length > 0 &&
					links.map((link) => (
						<LinkGridItem
							key={link.label}
							{...link}
							variant="horizontal"
							disableStagger
						/>
					))}
			</ul>
			{featured && <FeaturedArticle {...featured} />}
		</div>
	);
}
