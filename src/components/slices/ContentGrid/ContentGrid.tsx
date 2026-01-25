import ContentSections from "@/components/ContentSections";
import Slice from "../../Slice";
import ArticlesGrid from "./ArticlesGrid";
import TwoUpGrid from "./TwoUpGrid";

interface ContentGridProps {
	sections: { _type: string; heading: string; cards: any[]; articles: any[] }[];
}

export default function ContentGrid({ sections }: ContentGridProps) {
	const sectionComponents = {
		twoUp: TwoUpGrid,
		articlesGrid: ArticlesGrid,
	};

	return (
		<section className="flex flex-col px-0 gap-64 lg:gap-112">
			<ContentSections sections={sections} components={sectionComponents} />
		</section>
	);
}
