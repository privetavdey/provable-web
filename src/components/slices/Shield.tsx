import type { Link } from "@/types/data";
import GradientMask from "../GradientMask";
import HeadingGroup from "../HeadingGroup";
import LineArrangement from "../LineArrangement";
import ResponsiveImage from "../ResponsiveImage";
import Slice from "../Slice";
import Tag from "../Tag";

interface ShieldProps {
	heading: string;
	subheading: string;
	button: Link;
}

export default function Shield({
	heading: _heading,
	subheading,
	button,
}: ShieldProps) {
	return (
		<Slice className="pt-80 md:pt-150 pb-80 md:pb-150">
			<HeadingGroup subheading={subheading} button={button}>
				Experience privacy with
				<span className="inline-flex ml-16 items-baseline gap-[16px]">
					<img
						src="/icons/shield-logo.svg"
						alt="Shield"
						className="h-[.875em] w-auto pt-3"
					/>
					Shield
				</span>
			</HeadingGroup>
			<div className="mt-48 md:mt-56 relative">
				<div className="relative">
					<GradientMask position="bottom" className="z-3 h-240 md:h-460" />

					<div className="relative z-2 md:w-[60%] mx-auto">
						<ResponsiveImage
							src={{
								desktop: "/images/galileo/shield_desktop.png",
								tablet: "/images/galileo/shield_tablet.png",
								mobile: "/images/galileo/shield_mobile.png",
							}}
							alt="Shield"
						/>
					</div>
					<div className="flex justify-center gap-8 mt-24 md:hidden relative z-4">
						<Tag icon="chrome" label="Chrome Extension" className="!w-[48%]" />
						<Tag icon={["apple", "google-play"]} label="iOS & Android" className="!w-[48%]" />
					</div>
					<div className="hidden md:block absolute z-4 right-[2%] top-[12%]">
						<Tag icon={["apple", "google-play"]} label="iOS & Android" />
					</div>
					<div className="hidden md:block absolute z-4 left-[2%] bottom-[30%]">
						<Tag icon="chrome" label="Chrome Extension" />
					</div>
				</div>
				<LineArrangement
					className="absolute z-1 left-0 top-[60%] -translate-y-1/2 right-0 md:block hidden"
					variant="shield"
				/>
			</div>
		</Slice>
	);
}
