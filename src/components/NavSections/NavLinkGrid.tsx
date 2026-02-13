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
	borderLeft?: boolean;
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
	borderLeft = false,
	size = "small",
}: NavLinkGridProps) {
	const HeadingWrapper = href ? "a" : "div";

	return (
		<div
			className={cx(
				"md:p-8 flex flex-col pb-16 md:pb-0",
				featured && "justify-between",
				borderLeft && "md:pl-16 md:relative md:before:absolute md:before:left-0 md:before:top-[16px] md:before:bottom-[16px] md:before:w-px md:before:bg-black/10",
			)}
		>
			{(heading || blurb) && (
				<div className="mb-20 md:mb-24 md:pt-8 md:px-16">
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
					<LineRow
						count={40}
						className="mt-24 !opacity-15"
						theme="dark"
					/>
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
							disableAnimation
						/>
					))}
			</ul>
			{featured && <FeaturedArticle {...featured} />}
		</div>
	);
}
