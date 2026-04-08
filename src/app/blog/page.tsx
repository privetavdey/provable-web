import { getAllPosts } from "@/lib/blog";
import type { Metadata } from "next";
import BlogGrid from "./BlogGrid";
import BlogAnimationInit from "./BlogAnimationInit";

export const metadata: Metadata = {
	title: "Blog | Provable",
	description: "The latest news and updates from Provable",
};

export default async function BlogPage() {
	const posts = await getAllPosts();

	const tagSet = new Set<string>();
	for (const post of posts) {
		if (post.category) tagSet.add(post.category);
	}
	const tags = Array.from(tagSet);

	return (
		<main>
			<BlogAnimationInit />
			<section className="w-full max-w-[1536px] mx-auto px-margin-1 pt-[16rem] pb-[12rem] relative overflow-hidden">
				<div
					className="absolute top-0 left-0 right-0 hidden md:flex justify-between pointer-events-none overflow-hidden"
					aria-hidden="true"
				>
					<img
						src="/images/blog/graph-left.svg"
						alt=""
						className="w-[40%] max-w-[580px] h-auto opacity-60 animate-blog-lines-drift"
					/>
					<img
						src="/images/blog/graph-right.svg"
						alt=""
						className="w-[40%] max-w-[580px] h-auto opacity-60 animate-blog-lines-drift [animation-delay:3s]"
					/>
				</div>
				<div className="relative">
					<h1 className="text-48 font-bold mb-40 md:whitespace-nowrap">
						Read the latest from Provable
					</h1>
					<BlogGrid posts={posts} tags={tags} />
				</div>
			</section>
		</main>
	);
}
