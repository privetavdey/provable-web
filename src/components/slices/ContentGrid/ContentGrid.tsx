import ContentSections from "@/components/ContentSections";
import ArticlesGrid from "./ArticlesGrid";
import TwoUpGrid from "./TwoUpGrid";

interface ContentGridProps {
	sections: {
		_type: string;
		heading: string;
		cards: unknown[];
		articles: unknown[];
	}[];
}

export default function ContentGrid({ sections }: ContentGridProps) {
	const sectionComponents = {
		twoUp: TwoUpGrid,
		articlesGrid: ArticlesGrid,
	};

	return (
		<section className="flex flex-col px-0 gap-64 lg:gap-112 max-w-[1536px] mx-auto w-full">
			<ContentSections sections={sections} components={sectionComponents} />
		</section>
	);
}
