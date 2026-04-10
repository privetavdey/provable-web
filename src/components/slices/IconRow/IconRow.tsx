"use client";

import Slice from "../../Slice";
import IconRowItem from "./IconRowItem";

export default function IconRow({
	icons,
}: {
	icons: {
		heading: string;
		blurb: string;
		label?: string;
		icon: string;
	}[];
}) {
	return (
		<Slice className="grid grid-cols-1 lg:grid-cols-3 gap-64 md:gap-80 lg:gap-margin-1 pt-80 md:pt-150 pb-80 lg:pb-180">
			{icons.map((icon) => (
				<IconRowItem key={icon.heading} {...icon} />
			))}
		</Slice>
	);
}
