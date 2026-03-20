import type { ContentfulImage, Link } from "@/types/data";
import Button from "../Button";

interface LargeImageCardProps {
	subhead: string;
	background: ContentfulImage;
	heading: string;
	cta: Link;
}
export default function LargeImageCard({
	subhead,
	heading,
	cta,
	background,
}: LargeImageCardProps) {
	return (
		<div className="group rounded-md overflow-hidden text-white relative min-h-300 flex flex-col justify-between p-24">
			<p className="relative z-2 text-12-mono font-mono uppercase opacity-60">
				{subhead}
			</p>
			<div className="relative z-2">
				{heading && (
					<h3 className="font-bold text-24 lg:text-28 lg:w-[18ch]">
						{heading}
					</h3>
				)}
				{cta?.label && (
					<Button
						className="mt-16 !px-14 !py-8"
						label={cta.label}
						href={cta.href}
						variant="glass"
						disableAnimation
					/>
				)}
			</div>
			<img
				src={background}
				className="size-full absolute inset-0 object-cover duration-300 ease-quad-out group-hover:scale-[1.03]"
				alt=""
			/>
		</div>
	);
}
