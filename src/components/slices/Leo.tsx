import type { Link } from "@/types/data";
import GradientMask from "../GradientMask";
import HeadingGroup from "../HeadingGroup";
import HorizontalScroll from "../HorizontalScroll";
import LineArrangement from "../LineArrangement";
import LinkGridItem from "../LinkGridItem";
import Slice from "../Slice";
import Tag from "../Tag";
import LeoLogo from "../Icons/LeoLogo";

interface LeoProps {
	subheading: string;
	tags: { label: string; icon: string }[];
	button: Link;
	lists: {
		heading: string;
		items: { label: string; description: string; icon: string; href: string }[];
	}[];
}

export default function Leo({ subheading, button, lists, tags }: LeoProps) {
	return (
		<div>
			<Slice className="relative">
				<HeadingGroup subheading={subheading} button={button}>
					Build privacy-first with{" "}
					<span className="inline-flex items-baseline gap-8 ml-10 translate-y-1">
						<LeoLogo className="h-[.8em] pt-3 w-auto" />
					</span>
				</HeadingGroup>
				<div className="relative mt-48 md:mt-56">
					<div className="relative z-2">
						<img
							src="/images/leo/leo_desktop.svg"
							alt="Leo"
							className="mx-auto"
						/>
						<GradientMask position="bottom" className="z-3 h-240 md:h-460" />
					</div>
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
					{/* Floating tags - mobile: row below image */}
					<div className="flex flex-wrap justify-center gap-8 mt-24 md:hidden relative z-4">
						{tags.map((tag, i) => (
							<Tag
								key={tag.label}
								icon={tag.icon}
								label={tag.label}
								delay={i * 0.1}
							/>
						))}
					</div>
					{/* Floating tags - tablet+: positioned around code imagery */}
					<div className="hidden md:block absolute z-4 top-[2%] left-[calc(50%-215px)]">
						<Tag
							icon="block"
							label="Plugins for IDE of your choice"
							delay={0}
						/>
					</div>
					<div className="hidden md:block absolute z-4 top-[30%] right-[0%]">
						<Tag icon="programs" label="Intuitive syntax" delay={0.15} />
					</div>
					<div className="hidden md:block absolute z-4 bottom-[15%] left-[24px]">
						<Tag
							icon="puzzle-rewards"
							label="Seamless aleo integration"
							delay={0.3}
						/>
					</div>
					<div className="hidden md:block absolute z-4 bottom-[15%] right-[24px]">
						<Tag icon="target" label="Open-source" delay={0.45} />
					</div>
				</div>

				<ul className="grid grid-cols-1 mt-40 md:grid-cols-2 lg:grid-cols-3 gap-x-24 gap-y-48">
					{lists.map((list) => (
						<li key={list.heading} className="list-none w-full">
							<h3 className="text-12-mono mb-32 opacity-50 font-mono uppercase">
								{list.heading}
							</h3>
							<ul className="flex flex-col gap-y-24">
								{list?.items?.map((item) => (
									<LinkGridItem
										variant="vertical"
										key={item.label}
										// href={item.href}
										{...item}
									/>
								))}
							</ul>
						</li>
					))}
				</ul>
			</Slice>
			<LineArrangement variant="pageBreak" className="my-48 md:my-90" />
		</div>
	);
}
