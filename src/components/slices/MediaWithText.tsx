import Slice from "@/components/Slice";
import type { ContentfulImage, Link } from "@/types/data";
import Button from "../Button";
import cx from "classix";

interface MediaWithTextProps {
	subhead: string;
	icon: ContentfulImage;
	heading?: string;
	blurb: string;
	cta: Link;
	image: ContentfulImage;
	layout: "mediaLeft" | "mediaRight" | "mediaBottom";
}

const MediaWithText = ({
	subhead,
	icon,
	heading,
	blurb,
	cta,
	image,
	layout = "mediaLeft",
}: MediaWithTextProps) => {
	const styles = {
		wrapper: {
			mediaLeft: "lg:flex-row",
			mediaRight: "lg:flex-row-reverse",
			mediaBottom: "",
		},
		textWrapper: {
			mediaLeft: "lg:cols-w-5",
			mediaRight: "lg:cols-w-4 lg:pr-70",
			mediaBottom: "w-full",
		},
	};

	return (
		<Slice
			className={cx(
				"flex gap-gutter-1 gap-y-48 items-center flex-col pt-60 lg:pt-120",
				styles.wrapper[layout],
			)}
		>
			<div
				className={cx(
					"flex flex-col shrink-0 gap-y-28 items-start",
					styles.textWrapper[layout],
				)}
			>
				{subhead && <h2 className="text-14-mono opacity-64">{subhead}</h2>}
				<div className="flex items-center justify-center gap-16">
					{icon && <img className="h-42 w-auto" src={icon} alt={subhead} />}
					{heading && <h3 className="text-48 font-bold">{heading}</h3>}
				</div>

				{blurb && (
					<p className="text-16 opacity-64 whitespace-pre-wrap">{blurb}</p>
				)}
				{cta && <Button variant="outline" label={cta.label} href={cta.href} />}
			</div>
			<img
				src={image}
				alt=""
				className="flex-1 w-full h-auto object-contain min-w-0"
			/>
		</Slice>
	);
};

export default MediaWithText;
