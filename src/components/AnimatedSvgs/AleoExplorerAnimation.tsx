import GradientMask from "../GradientMask";
import ResponsiveImage from "../ResponsiveImage";
import Tag from "../Tag";

export default function AleoExplorerAnimation({
	tags,
}: {
	tags: { label: string; icon: string }[];
}) {
	return (
		<div className="relative z-2 grid grid-cols-2 md:block">
			{tags?.[0] && (
				<Tag
					icon={tags[0].icon}
					label={tags[0].label}
					className="absolute bottom-0 left-0 md:-left-10 w-[48%] 	md:left-20 lg:-left-50 md:!w-150 md:bottom-1/3"
				/>
			)}
			{tags?.[1] && (
				<Tag
					icon={tags[1].icon}
					label={tags[1].label}
					className="w-[48%] md:!w-150 bottom-0 right-0 absolute md:top-20 md:bottom-auto md:right-20 lg:-right-20"
				/>
			)}
			<ResponsiveImage
				src={{
					desktop: "/images/aleo/aleo_desktop.svg",
					tablet: "/images/aleo/aleo_tablet.svg",
					mobile: "/images/aleo/aleo_mobile.svg",
				}}
				alt="Aleo Explorer"
				className="col-span-2 col-start-1"
			/>

			<GradientMask position="bottom" className="z-2 h-[50vh] lg:h-460" />
		</div>
	);
}
