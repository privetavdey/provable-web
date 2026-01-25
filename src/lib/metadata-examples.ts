// Example usage of the metadata system

import { generatePageMetadata, commonPageMetadata } from "./metadata";

// Example 1: Using pre-configured metadata for common pages
export const aboutPageMetadata = commonPageMetadata.about;

// Example 2: Generating custom metadata for a specific page
export const blogPostMetadata = generatePageMetadata({
  title: "The Future of Verifiable Computing",
  description:
    "Exploring the latest developments in verifiable computing and how they're shaping the future of technology.",
  keywords: ["verifiable computing", "blockchain", "technology", "future"],
  image: "/blog/verifiable-computing-og.jpg",
  canonical: "https://provable.com/blog/verifiable-computing",
});

// Example 3: Generating metadata for a page that shouldn't be indexed
export const privatePageMetadata = generatePageMetadata({
  title: "Private Dashboard",
  description: "User dashboard",
  noIndex: true,
});

// Example 4: Future Contentful integration example
/*
import { generateContentfulMetadata } from "./metadata";

// This would be used when fetching data from Contentful
export async function getContentfulPageMetadata(slug: string) {
  const contentfulData = await fetchContentfulPage(slug);
  
  return generateContentfulMetadata({
    title: contentfulData.title,
    description: contentfulData.description,
    keywords: contentfulData.tags,
    ogImage: {
      url: contentfulData.ogImage.url,
      width: contentfulData.ogImage.width,
      height: contentfulData.ogImage.height,
      alt: contentfulData.ogImage.alt,
    },
    twitterImage: contentfulData.twitterImage,
    canonical: `https://provable.com/${slug}`,
    publishedAt: contentfulData.publishedAt,
    updatedAt: contentfulData.updatedAt,
  });
}
*/
