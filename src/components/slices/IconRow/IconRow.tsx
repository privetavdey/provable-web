"use client";

import cx from "classix";
import Slice from "../../Slice";
import styles from "./icon-row.module.css";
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
		<Slice className="grid grid-cols-1 lg:grid-cols-3 gap-64 md:gap-80 lg:gap-margin-1 pt-100 pb-80 lg:pb-180">
			{icons.map((icon) => (
				<IconRowItem key={icon.heading} {...icon} />
			))}
		</Slice>
	);
}
