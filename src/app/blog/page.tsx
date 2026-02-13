import { getAllPosts } from "@/lib/blog";
import type { Metadata } from "next";
import BlogGrid from "./BlogGrid";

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
			<section className="w-full max-w-[1536px] mx-auto px-margin-1 pt-[16rem] pb-[12rem]">
				<div className="max-w-[1400px] mx-auto">
					<h1 className="text-48 font-bold mb-40 max-w-[485px]">
						Read the latest from Provable
					</h1>
					<BlogGrid posts={posts} tags={tags} />
				</div>
			</section>
		</main>
	);
}
