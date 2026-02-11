import ContentSections from "@/components/ContentSections";
import Slice from "../../Slice";
import TextWithImage from "./TextWithImage";
import LogoRow from "./LogoRow";

export default function AboutTable({
	sections,
}: {
	sections: { _type: string; [key: string]: unknown }[];
}) {
	const components = {
		textWithImage: TextWithImage,
		logoRow: LogoRow,
	};

	return (
		<Slice className="mb-96">
			<ul>
				<ContentSections sections={sections} components={components} />
			</ul>
		</Slice>
	);
}
