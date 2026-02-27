import type { Metadata } from "next";

// Base metadata configuration
export const baseMetadata = {
	title: {
		template: "%s | Provable",
		default: "Provable",
	},
	description: "Provable - Building the future of verifiable computing",
	keywords: ["provable", "verifiable computing", "blockchain", "technology"],
	authors: [{ name: "Provable Team" }],
	creator: "Provable",
	publisher: "Provable",
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			"max-video-preview": -1,
			"max-image-preview": "large",
			"max-snippet": -1,
		},
	},
	openGraph: {
		type: "website",
		locale: "en_US",
		url: "https://provable.com",
		siteName: "Provable",
		title: "Provable - Building the future of verifiable computing",
		description: "Provable - Building the future of verifiable computing",
		images: [
			{
				url: "/og-image.jpg",
				width: 1200,
				height: 630,
				alt: "Provable",
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		title: "Provable - Building the future of verifiable computing",
		description: "Provable - Building the future of verifiable computing",
		images: ["/og-image.jpg"],
		creator: "@provable",
	},
	icons: {
		icon: [
			{
				url: "/favicon-black.svg",
				type: "image/svg+xml",
				media: "(prefers-color-scheme: light)",
			},
			{
				url: "/favicon-white.svg",
				type: "image/svg+xml",
				media: "(prefers-color-scheme: dark)",
			},
		],
		apple: "/apple-touch-icon.png",
	},
	manifest: "/site.webmanifest",
} satisfies Metadata;

// Interface for page-specific metadata
export interface PageMetadata {
	title?: string;
	description?: string;
	keywords?: string[];
	image?: string;
	noIndex?: boolean;
	canonical?: string;
}

// Interface for Contentful metadata (future use)
export interface ContentfulMetadata {
	title: string;
	description: string;
	keywords?: string[];
	ogImage?: {
		url: string;
		width: number;
		height: number;
		alt: string;
	};
	twitterImage?: string;
	canonical?: string;
	noIndex?: boolean;
	publishedAt?: string;
	updatedAt?: string;
}

// Utility function to generate metadata for a page
export function generatePageMetadata(
	pageMetadata: PageMetadata = {},
): Metadata {
	const {
		title,
		description,
		keywords = [],
		image,
		noIndex = false,
		canonical,
	} = pageMetadata;

	const fullTitle = title ? `${title} | Provable` : baseMetadata.title.default;
	const fullDescription = description || baseMetadata.description;
	const allKeywords = [...baseMetadata.keywords, ...keywords];

	return {
		...baseMetadata,
		title: fullTitle,
		description: fullDescription,
		keywords: allKeywords,
		robots: noIndex ? { index: false, follow: false } : baseMetadata.robots,
		alternates: canonical ? { canonical } : undefined,
		openGraph: {
			...baseMetadata.openGraph,
			title: fullTitle,
			description: fullDescription,
			images: image
				? [
						{
							url: image,
							width: 1200,
							height: 630,
							alt: title || "Provable",
						},
					]
				: baseMetadata.openGraph.images,
		},
		twitter: {
			...baseMetadata.twitter,
			title: fullTitle,
			description: fullDescription,
			images: image ? [image] : baseMetadata.twitter.images,
		},
	};
}

// Utility function to generate metadata from Contentful (future use)
export function generateContentfulMetadata(
	contentfulData: ContentfulMetadata,
): Metadata {
	const {
		title,
		description,
		keywords = [],
		ogImage,
		twitterImage,
		canonical,
		noIndex = false,
		publishedAt,
		updatedAt,
	} = contentfulData;

	const fullTitle = `${title} | Provable`;
	const allKeywords = [...baseMetadata.keywords, ...keywords];

	return {
		...baseMetadata,
		title: fullTitle,
		description,
		keywords: allKeywords,
		robots: noIndex ? { index: false, follow: false } : baseMetadata.robots,
		alternates: canonical ? { canonical } : undefined,
		openGraph: {
			...baseMetadata.openGraph,
			title: fullTitle,
			description,
			images: ogImage ? [ogImage] : baseMetadata.openGraph.images,
			...(publishedAt && { publishedTime: publishedAt }),
			...(updatedAt && { modifiedTime: updatedAt }),
		},
		twitter: {
			...baseMetadata.twitter,
			title: fullTitle,
			description,
			images: twitterImage ? [twitterImage] : baseMetadata.twitter.images,
		},
	};
}

// Pre-configured metadata for common pages
export const commonPageMetadata = {
	home: generatePageMetadata({
		title: "Home",
		description: "Provable - Building the future of verifiable computing",
	}),
	about: generatePageMetadata({
		title: "About",
		description:
			"Learn about Provable and our mission to build the future of verifiable computing",
		keywords: ["about", "company", "mission", "team"],
	}),
	contact: generatePageMetadata({
		title: "Contact",
		description: "Get in touch with the Provable team",
		keywords: ["contact", "support", "help"],
	}),
} as const;
