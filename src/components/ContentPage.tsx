import { sections } from "@/lib/slices";
import ContentSections from "./ContentSections";

export default function ContentPage({ slices }: { slices: any[] }) {
	return (
		<main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
			<ContentSections sections={slices} components={sections} />
		</main>
	);
}
 