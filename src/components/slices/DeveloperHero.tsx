import Slice from "@/components/Slice";
import type { ContentfulImage } from "@/types/data";

interface DeveloperHeroProps {
	heading: string;
	blurb: string;
	boxes: {
		label: string;
		icon: string;
	}[];
	background: ContentfulImage;
}

const Box = ({ label, icon }: { label: string; icon: string }) => {
	return (
		<div className="flex flex-col justify-between px-16 py-20 gap-4 is-white-glass overflow-hidden rounded-md w-134 aspect-[128/96] shadow-glass-dim !bg-white/4 text-center flex-center text-white">
			<img
				src={icon}
				className="h-26 max-w-45 object-contain w-auto"
				alt={label}
			/>
			<p className="text-14-mono">{label}</p>
		</div>
	);
};

const DeveloperHero = ({
	heading,
	blurb,
	boxes,
	background,
}: DeveloperHeroProps) => {
	return (
		<header className="h-screen w-full relative flex-col flex-center">
			<div className="flex-center px-margin-1 text-white flex-col relative z-2 text-center mx-auto lg:cols-w-8">
				<h1 className="text-32 md:text-48 lg:text-64 font-bold">{heading}</h1>
				<p className="text-16 mt-15 lg:text-14 font-medium opacity-80 lg:cols-w-4">
					{blurb}
				</p>
			</div>
			<div className="flex px-margin-1 relative justify-center z-2 flex-wrap gap-6 mt-30">
				{boxes.map((box) => (
					<Box key={box.label} {...box} />
				))}
			</div>
			<img
				className="absolute inset-0 size-full z-1 object-cover"
				src={background}
				alt=""
			/>
		</header>
	);
};

export default DeveloperHero;
