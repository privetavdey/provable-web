import type { Link } from "@/types/data";
import GradientMask from "../GradientMask";
import HeadingGroup from "../HeadingGroup";
import GalileoLogo from "../Icons/GalileoLogo";
import LineArrangement from "../LineArrangement";
import ResponsiveImage from "../ResponsiveImage";
import Slice from "../Slice";

interface GalileoProps {
	heading: string;
	subheading: string;
	button: Link;
}

export default function Galileo({
	heading: _heading,
	subheading,
	button,
}: GalileoProps) {
	return (
		<div className="relative">
			<Slice className="pb-80 lg:pb-150 flex flex-col items-center">
				<HeadingGroup subheading={subheading} button={button}>
					Experience privacy with
					<div className="inline-flex ml-20 items-baseline gap-8">
						<GalileoLogo className="h-[.875em] w-auto pt-3" />
						Galileo
					</div>
				</HeadingGroup>
				<div className="mt-48 lg:mt-56 w-full">
					<div className="relative">
						<GradientMask position="bottom" className="z-3 h-240 lg:h-460" />

						<ResponsiveImage
							className="relative z-2 lg:w-[60%] mx-auto"
							src={{
								desktop: "/images/galileo/galileo_desktop.png",
								tablet: "/images/galileo/galileo_tablet.png",
								mobile: "/images/galileo/galileo_mobile.png",
							}}
							alt="Aleo"
						/>
					</div>
					<LineArrangement
						className="absolute z-1 left-0 top-[60%] -translate-y-1/2 right-0 lg:block hidden"
						variant="galileo"
					/>
				</div>
			</Slice>
		</div>
	);
}
