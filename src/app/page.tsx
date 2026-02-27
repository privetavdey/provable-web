import ContentSections from "@/components/ContentSections";
import { sections } from "@/lib/slices";
import data from "@/lib/data";
import { getLatestPosts } from "@/lib/blog";

export default async function Home() {
	const articles = await getLatestPosts(5);

	const slices = data.slices.map((slice) => {
		if (slice._type !== "contentGrid") return slice;
		return {
			...slice,
			sections: (
				slice as { sections: { _type: string; [key: string]: unknown }[] }
			).sections.map((section) => {
				if (section._type !== "articlesGrid") return section;
				return { ...section, articles };
			}),
		};
	});

	return (
		<main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
			<ContentSections sections={slices} components={sections} />
		</main>
	);
}
