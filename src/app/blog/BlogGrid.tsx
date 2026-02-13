"use client";

import type { ArticleData } from "@/lib/blog";
import BlurImage from "@/components/BlurImage";
import { useState } from "react";
import cx from "classix";

function ArticleCard({
	article,
	size = "small",
}: {
	article: ArticleData;
	size?: "hero" | "sidebar" | "medium" | "small";
}) {
	return (
		<a href={article.href} className="flex flex-col gap-16 group">
			<div
				className={cx(
					"overflow-hidden bg-black/4",
					size === "hero" && "rounded-[2.4rem] aspect-[925/520]",
					size === "sidebar" && "rounded-[1.6rem] h-[260px]",
					size === "medium" && "rounded-[1.6rem] h-[260px]",
					size === "small" && "rounded-[1.2rem] aspect-[332/186]",
				)}
			>
				<BlurImage
					src={article.thumbnail}
					alt={article.heading}
					blurDataURL={article.blurDataURL}
				/>
			</div>
			<div className="flex flex-col gap-12">
				<span className="text-12-mono font-mono uppercase opacity-65">
					{article.category}
				</span>
				<h2
					className={cx(
						"font-bold",
						size === "hero" && "text-32 lg:text-48",
						size === "sidebar" && "text-24",
						size === "medium" && "text-24",
						size === "small" && "text-24",
					)}
				>
					{article.heading}
				</h2>
				{article.byline && size === "hero" && (
					<p className="font-medium opacity-65 leading-[1.3] text-16 max-w-[600px]">
						{article.byline}
					</p>
				)}
			</div>
		</a>
	);
}

export default function BlogGrid({
	posts,
	tags,
}: {
	posts: ArticleData[];
	tags: string[];
}) {
	const [activeTag, setActiveTag] = useState<string | null>(null);

	const filtered = activeTag
		? posts.filter((p) => p.category === activeTag)
		: posts;

	// Split into layout sections
	const heroPost = filtered[0];
	const sidebarPosts = filtered.slice(1, 4);
	const mediumPosts = filtered.slice(4, 7);
	const smallPosts = filtered.slice(7);

	return (
		<div className="flex flex-col gap-[4.8rem]">
			{/* Filter tabs */}
			<div className="flex flex-wrap gap-8">
				<button
					type="button"
					onClick={() => setActiveTag(null)}
					className={cx(
						"px-24 h-48 rounded-full text-12-mono font-mono uppercase inline-flex items-center transition-colors duration-250 ease-quad-out",
						activeTag === null
							? "bg-offblack/80 text-white shadow-dark-inner"
							: "bg-black/4 text-black/65 hover:bg-black/8",
					)}
				>
					All
				</button>
				{tags.map((tag) => (
					<button
						key={tag}
						type="button"
						onClick={() => setActiveTag(activeTag === tag ? null : tag)}
						className={cx(
							"px-24 h-48 rounded-full text-12-mono font-mono uppercase inline-flex items-center transition-colors duration-250 ease-quad-out",
							activeTag === tag
								? "bg-offblack/80 text-white shadow-dark-inner"
								: "bg-black/4 text-black/65 hover:bg-black/8",
						)}
					>
						{tag}
					</button>
				))}
			</div>

			{filtered.length === 0 && (
				<p className="text-16 opacity-50 py-48">No posts found.</p>
			)}

			{/* Hero row: large card + sidebar stack */}
			{heroPost && (
				<div className="flex flex-col lg:flex-row gap-24">
					<div className="flex-1 min-w-0">
						<ArticleCard article={heroPost} size="hero" />
					</div>
					{sidebarPosts.length > 0 && (
						<div className="flex flex-col gap-[4.8rem] lg:w-[32%] shrink-0">
							{sidebarPosts.map((post) => (
								<ArticleCard key={post.href} article={post} size="sidebar" />
							))}
						</div>
					)}
				</div>
			)}

			{/* Medium row: 3 columns */}
			{mediumPosts.length > 0 && (
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-24 gap-y-[4.8rem]">
					{mediumPosts.map((post) => (
						<ArticleCard key={post.href} article={post} size="medium" />
					))}
				</div>
			)}

			{/* Small rows: 3 columns */}
			{smallPosts.length > 0 && (
				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-24 gap-y-[4.8rem]">
					{smallPosts.map((post) => (
						<ArticleCard key={post.href} article={post} size="small" />
					))}
				</div>
			)}
		</div>
	);
}
