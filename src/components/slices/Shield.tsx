import type { Link } from "@/types/data";
import GradientMask from "../GradientMask";
import HeadingGroup from "../HeadingGroup";
import LineArrangement from "../LineArrangement";
import ResponsiveImage from "../ResponsiveImage";
import Slice from "../Slice";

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
		<Slice className="pt-80 lg:pt-150 pb-80 lg:pb-150">
			<HeadingGroup subheading={subheading} button={button}>
				Experience privacy with
				<span className="inline-flex ml-8 items-baseline gap-[16px]">
					<img
						src="/icons/shield-logo.svg"
						alt="Shield"
						className="h-[.875em] w-auto pt-3 -ml-2"
					/>
					Shield
				</span>
			</HeadingGroup>
			<div className="mt-48 lg:mt-56 relative">
				<div className="relative">
					<GradientMask position="bottom" className="z-3 h-240 lg:h-460" />

					<div className="relative z-2 lg:w-[60%] mx-auto">
						<ResponsiveImage
							src={{
								desktop: "/images/galileo/shield_desktop.png",
								tablet: "/images/galileo/shield_tablet.png",
								mobile: "/images/galileo/shield_mobile.png",
							}}
							alt="Shield"
						/>
					</div>
				</div>
				<LineArrangement
					className="absolute z-1 left-0 top-[60%] -translate-y-1/2 right-0 lg:block hidden"
					variant="shield"
				/>
			</div>
		</Slice>
	);
}
