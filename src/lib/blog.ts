import { contentfulFetch, isContentfulConfigured } from "./contentful";

interface ContentfulAsset {
	sys: { id: string };
	fields: {
		file: { url: string };
		title: string;
	};
}

interface ContentfulEntry {
	sys: { id: string; contentType?: { sys: { id: string } } };
	fields: Record<string, unknown>;
}

// biome-ignore lint/suspicious/noExplicitAny: Contentful rich text has deeply nested structure
type RichTextDocument = any;

interface ContentfulBlogPost {
	fields: {
		title: string;
		slug: string;
		publishedDate: string;
		featuredImage?: { sys: { id: string } };
		shortDescription?: string;
		tag?: string;
		content?: RichTextDocument;
		author?: { sys: { id: string } };
	};
}

interface ContentfulResponse {
	total: number;
	items: ContentfulBlogPost[];
	includes?: {
		Asset?: ContentfulAsset[];
		Entry?: ContentfulEntry[];
	};
}

async function fetchBlogEntries(
	params: Record<string, string>,
): Promise<ContentfulResponse> {
	if (!isContentfulConfigured()) {
		return { total: 0, items: [] };
	}

	return contentfulFetch<ContentfulResponse>("/entries", params);
}

function resolveAssetUrl(
	assetId: string,
	assets: ContentfulAsset[],
	width = 1200,
): string | undefined {
	const asset = assets.find((a) => a.sys.id === assetId);
	if (!asset) return undefined;
	const url = asset.fields.file.url;
	return `https:${url}?w=${width}&fm=webp&q=80`;
}

function resolveAssetBlurUrl(
	assetId: string,
	assets: ContentfulAsset[],
): string | undefined {
	const asset = assets.find((a) => a.sys.id === assetId);
	if (!asset) return undefined;
	const url = asset.fields.file.url;
	return `https:${url}?w=20&q=20&fm=jpg`;
}

async function generateBlurDataURL(
	blurUrl: string | undefined,
): Promise<string | undefined> {
	if (!blurUrl) return undefined;
	try {
		const res = await fetch(blurUrl);
		if (!res.ok) return undefined;
		const buffer = await res.arrayBuffer();
		const base64 = Buffer.from(buffer).toString("base64");
		return `data:image/jpeg;base64,${base64}`;
	} catch {
		return undefined;
	}
}

async function resolveBlurDataURLs(
	items: { featuredImage?: { sys: { id: string } } }[],
	assets: ContentfulAsset[],
): Promise<Map<string, string>> {
	const map = new Map<string, string>();
	const entries = items
		.filter((item) => item.featuredImage)
		.map((item) => ({
			id: item.featuredImage?.sys.id,
			blurUrl: resolveAssetBlurUrl(item.featuredImage?.sys.id, assets),
		}));

	const results = await Promise.all(
		entries.map(async (e) => ({
			id: e.id,
			dataURL: await generateBlurDataURL(e.blurUrl),
		})),
	);

	for (const r of results) {
		if (r.dataURL) map.set(r.id, r.dataURL);
	}
	return map;
}

function resolveAuthorName(
	authorId: string,
	entries: ContentfulEntry[],
): string | undefined {
	const entry = entries.find(
		(e) =>
			e.sys.id === authorId && e.sys.contentType?.sys?.id === "componentAuthor",
	);
	return entry?.fields?.internalName as string | undefined;
}

function extractPlainText(content: RichTextDocument, maxLength = 160): string {
	if (!content) return "";
	let text = "";
	// biome-ignore lint/suspicious/noExplicitAny: recursive rich text walker
	function walk(node: any) {
		if (text.length >= maxLength) return;
		if (node.value && typeof node.value === "string") {
			text += node.value;
		}
		if (Array.isArray(node.content)) {
			for (const child of node.content) {
				walk(child);
			}
		}
	}
	walk(content);
	if (text.length > maxLength) {
		text = `${text.slice(0, maxLength).trimEnd()}...`;
	}
	return text;
}

function estimateReadingTime(content: RichTextDocument): number {
	if (!content) return 1;
	let wordCount = 0;
	// biome-ignore lint/suspicious/noExplicitAny: recursive rich text walker
	function walk(node: any) {
		if (node.value && typeof node.value === "string") {
			wordCount += node.value.split(/\s+/).filter(Boolean).length;
		}
		if (Array.isArray(node.content)) {
			for (const child of node.content) {
				walk(child);
			}
		}
	}
	walk(content);
	return Math.max(1, Math.round(wordCount / 250));
}

export interface ArticleData {
	heading: string;
	category: string;
	thumbnail: string;
	blurDataURL?: string;
	byline: string;
	href: string;
}

export interface FeaturedArticleData {
	href: string;
	category: string;
	thumbnail: string;
	blurDataURL?: string;
	title: string;
}

export interface BlogPost {
	title: string;
	slug: string;
	publishedDate: string;
	tag: string;
	shortDescription: string;
	thumbnail: string;
	blurDataURL?: string;
	content: RichTextDocument;
	authorName: string;
	readingTime: number;
}

export async function getLatestPosts(limit = 5): Promise<ArticleData[]> {
	const data = await fetchBlogEntries({
		content_type: "pageBlogPost",
		order: "-fields.publishedDate",
		limit: String(limit),
		include: "1",
		select:
			"fields.title,fields.slug,fields.publishedDate,fields.featuredImage,fields.shortDescription,fields.tag,fields.content",
	});

	const assets = data.includes?.Asset ?? [];
	const blurMap = await resolveBlurDataURLs(
		data.items.map((i) => i.fields),
		assets,
	);

	return data.items.map((item) => ({
		heading: item.fields.title,
		category: item.fields.tag ?? "Blog",
		thumbnail: item.fields.featuredImage
			? (resolveAssetUrl(item.fields.featuredImage.sys.id, assets) ??
				"/images/article_placeholder_pink.jpg")
			: "/images/article_placeholder_pink.jpg",
		blurDataURL: item.fields.featuredImage
			? blurMap.get(item.fields.featuredImage.sys.id)
			: undefined,
		byline:
			item.fields.shortDescription || extractPlainText(item.fields.content),
		href: `/blog/${item.fields.slug}`,
	}));
}

export async function getLatestPost(): Promise<FeaturedArticleData | null> {
	const posts = await getLatestPosts(1);
	if (posts.length === 0) return null;
	const post = posts[0];
	return {
		href: post.href,
		category: post.category,
		thumbnail: post.thumbnail,
		blurDataURL: post.blurDataURL,
		title: post.heading,
	};
}

export async function getAllPosts(): Promise<ArticleData[]> {
	const data = await fetchBlogEntries({
		content_type: "pageBlogPost",
		order: "-fields.publishedDate",
		limit: "100",
		include: "1",
		select:
			"fields.title,fields.slug,fields.publishedDate,fields.featuredImage,fields.shortDescription,fields.tag,fields.content",
	});

	const assets = data.includes?.Asset ?? [];
	const blurMap = await resolveBlurDataURLs(
		data.items.map((i) => i.fields),
		assets,
	);

	return data.items.map((item) => ({
		heading: item.fields.title,
		category: item.fields.tag ?? "Blog",
		thumbnail: item.fields.featuredImage
			? (resolveAssetUrl(item.fields.featuredImage.sys.id, assets) ??
				"/images/article_placeholder_pink.jpg")
			: "/images/article_placeholder_pink.jpg",
		blurDataURL: item.fields.featuredImage
			? blurMap.get(item.fields.featuredImage.sys.id)
			: undefined,
		byline:
			item.fields.shortDescription || extractPlainText(item.fields.content),
		href: `/blog/${item.fields.slug}`,
	}));
}

export async function getPost(slug: string): Promise<BlogPost | null> {
	const data = await fetchBlogEntries({
		content_type: "pageBlogPost",
		"fields.slug": slug,
		limit: "1",
		include: "2",
	});

	if (data.items.length === 0) return null;

	const item = data.items[0];
	const assets = data.includes?.Asset ?? [];
	const entries = data.includes?.Entry ?? [];

	const blurMap = await resolveBlurDataURLs([item.fields], assets);

	return {
		title: item.fields.title,
		slug: item.fields.slug,
		publishedDate: item.fields.publishedDate,
		tag: item.fields.tag ?? "Blog",
		shortDescription: item.fields.shortDescription ?? "",
		thumbnail: item.fields.featuredImage
			? (resolveAssetUrl(item.fields.featuredImage.sys.id, assets, 1200) ??
				"/images/article_placeholder_pink.jpg")
			: "/images/article_placeholder_pink.jpg",
		blurDataURL: item.fields.featuredImage
			? blurMap.get(item.fields.featuredImage.sys.id)
			: undefined,
		content: item.fields.content,
		authorName: item.fields.author
			? (resolveAuthorName(item.fields.author.sys.id, entries) ?? "Provable")
			: "Provable",
		readingTime: estimateReadingTime(item.fields.content),
	};
}

export async function getPostSlugs(): Promise<string[]> {
	const data = await fetchBlogEntries({
		content_type: "pageBlogPost",
		select: "fields.slug",
		limit: "100",
	});

	return data.items.map((item) => item.fields.slug);
}

export async function getRelatedPosts(
	excludeSlug: string,
	limit = 3,
): Promise<ArticleData[]> {
	const all = await getLatestPosts(limit + 1);
	return all.filter((p) => p.href !== `/blog/${excludeSlug}`).slice(0, limit);
}
