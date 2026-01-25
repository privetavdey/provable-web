import type { Link } from "@/types/data";
import Chip from "../Chip";
import GradientMask from "../GradientMask";
import HeadingGroup from "../HeadingGroup";
import ResponsiveImage from "../ResponsiveImage";
import Slice from "../Slice";
import AleoLogo from "../Icons/AleoLogo";
import AleoExplorerAnimation from "../AnimatedSvgs/AleoExplorerAnimation";
import HorizontalScroll from "../HorizontalScroll";

interface AleoProps {
	subheading: string;
	button: Link;
	tags: { label: string; icon: string }[];
}

export default function Aleo({ subheading, button, tags }: AleoProps) {
	return (
		<Slice className="pb-80 lg:pb-150">
			<HeadingGroup
				className="mb-48 lg:mb-52 [&_p]:mx-auto [&_p]:w-[20ch] lg:[&_p]:w-full"
				subheading={subheading}
				button={button}
			>
				<div className="text-28">Aleo Blockchain </div>
				<span className="inline-flex items-center gap-15 ml-20">
					<AleoLogo className="h-[.8em] w-auto py-3" alt="Aleo" />
					Explorer
				</span>
			</HeadingGroup>
			<div className="relative">
				<AleoExplorerAnimation tags={tags} />
				<HorizontalScroll
					src="/images/leo/leo_backer_lower.svg"
					className="absolute z-1 h-auto top-[10%]"
					style={{
						left: "50%",
						transform: "translateX(-50%)",
						width: "100vw",
					}}
					speed={30}
					direction="right"
				/>
				<HorizontalScroll
					src="/images/leo/leo_backer_lower.svg"
					className="absolute z-1 h-auto bottom-[8%]"
					style={{
						left: "50%",
						transform: "translateX(-50%)",
						width: "100vw",
					}}
					speed={25}
					direction="left"
				/>
			</div>
		</Slice>
	);
}
