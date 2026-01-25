import ContentSections from "@/components/ContentSections";
import { sections } from "@/lib/slices";
import data from "@/lib/data";

export default function Home() {
	return (
		<main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
			<ContentSections sections={data.slices} components={sections} />
		</main>
	);
}
