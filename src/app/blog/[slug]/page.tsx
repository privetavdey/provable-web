import { notFound } from "next/navigation";
import { getPost, getRelatedPosts, getPostSlugs } from "@/lib/blog";
import { RichText } from "@/lib/richtext";
import BlurImage from "@/components/BlurImage";
import BlogAnimationInit from "../BlogAnimationInit";
import type { Metadata } from "next";

export async function generateStaticParams() {
	const slugs = await getPostSlugs();
	return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
	params,
}: {
	params: Promise<{ slug: string }>;
}): Promise<Metadata> {
	const { slug } = await params;
	const post = await getPost(slug);
	if (!post) return {};
	return {
		title: `${post.title} | Provable Blog`,
		description: post.shortDescription,
	};
}

function formatDate(dateString: string) {
	return new Date(dateString).toLocaleDateString("en-US", {
		year: "numeric",
		month: "long",
		day: "numeric",
	});
}

export default async function BlogPostPage({
	params,
}: {
	params: Promise<{ slug: string }>;
}) {
	const { slug } = await params;
	const [post, relatedPosts] = await Promise.all([
		getPost(slug),
		getRelatedPosts(slug, 3),
	]);

	if (!post) notFound();

	return (
		<main>
			<BlogAnimationInit />
			{/* Header */}
			<section className="w-full max-w-[1536px] mx-auto px-margin-1 pt-[10rem] md:pt-[16rem] pb-48 relative overflow-hidden">
				<div
					className="absolute top-0 left-0 right-0 hidden md:flex justify-between pointer-events-none overflow-hidden"
					aria-hidden="true"
				>
					<img
						src="/images/blog/graph-left.svg"
						alt=""
						className="w-[40%] max-w-[580px] h-auto opacity-60"
					/>
					<img
						src="/images/blog/graph-right.svg"
						alt=""
						className="w-[40%] max-w-[580px] h-auto opacity-60"
					/>
				</div>
				<div className="flex flex-col items-center gap-24 max-w-[924px] mx-auto relative">
					<div className="flex flex-col items-center gap-16">
						<span className="text-12-mono font-mono uppercase opacity-65">
							{post.tag}
						</span>
						<h1 className="text-32 lg:text-48 font-bold text-center max-w-[720px]">
							{post.title}
						</h1>
					</div>
					{post.shortDescription && (
						<p className="text-16 lg:text-[1.8rem] lg:leading-[2.8rem] text-center opacity-65 font-medium max-w-[720px]">
							{post.shortDescription}
						</p>
					)}
					<div className="flex items-center gap-32 text-12-mono font-mono uppercase">
						<span className="opacity-65">{formatDate(post.publishedDate)}</span>
						<span className="opacity-50">{post.readingTime} min read</span>
					</div>
				</div>
			</section>

			{/* Hero Image */}
			<section className="w-full max-w-[1536px] mx-auto px-margin-1 mb-64">
				<div className="max-w-[924px] mx-auto rounded-[2.4rem] overflow-hidden aspect-[924/440]">
					<BlurImage
						src={post.thumbnail}
						alt={post.title}
						blurDataURL={post.blurDataURL}
					/>
				</div>
			</section>

			{/* Article Body */}
			<section className="w-full max-w-[1536px] mx-auto px-margin-1 mb-64">
				<div className="max-w-[688px] mx-auto blog-content">
					<RichText content={post.content} />
				</div>
			</section>

			{/* Article Footer */}
			<section className="w-full max-w-[1536px] mx-auto px-margin-1 mb-[12rem]">
				<div className="flex items-center justify-center gap-16 text-12-mono font-mono uppercase">
					<span className="opacity-65">{formatDate(post.publishedDate)}</span>
					<span className="opacity-50">&middot;</span>
					<span className="opacity-50">{post.authorName}</span>
				</div>
			</section>

			{/* Related Posts */}
			{relatedPosts.length > 0 && (
				<section className="w-full max-w-[1536px] mx-auto px-margin-1 mb-[12rem]">
					<div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-32 lg:gap-48">
						<h2 className="text-32 font-bold shrink-0">Read more</h2>
						<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-24 flex-1">
							{relatedPosts.map((article) => (
								<a
									key={article.href}
									href={article.href}
									className="flex flex-col gap-16"
								>
									<div className="overflow-hidden rounded-[1.2rem] aspect-[332/186] bg-black/4">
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
										<div className="flex flex-col gap-12">
											<h3 className="text-24 font-bold">{article.heading}</h3>
											{article.byline && (
												<p className="text-14 font-medium opacity-65 leading-[1.3]">
													{article.byline}
												</p>
											)}
										</div>
									</div>
								</a>
							))}
						</div>
					</div>
				</section>
			)}
		</main>
	);
}
