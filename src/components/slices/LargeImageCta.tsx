import Slice from "@/components/Slice";
import type { ContentfulImage, Link } from "@/types/data";
import Button from "../Button";

interface LargeImageCtaProps {
	topEyebrow: string;
	heading: string;
	bottomEyebrow: string;
	background: ContentfulImage;
	blurb: string;
	buttons: Link[];
}

const CornerImages = () => {
	return (
		<>
			<img
				className="absolute size-[var(--size-mobile)] lg:size-[var(--size)] z-2 top-[var(--spacing)] left-[var(--spacing)]"
				src="/icons/vertical_lines.svg"
				alt=""
			/>
			<img
				className="absolute size-[var(--size-mobile)] lg:size-[var(--size)] z-2 top-[var(--spacing)] right-[var(--spacing)]"
				src="/icons/vertical_lines.svg"
				alt=""
			/>
			<img
				className="absolute size-[var(--size-mobile)] lg:size-[var(--size)]  z-2 bottom-[var(--spacing)] left-[var(--spacing)]"
				src="/icons/vertical_lines.svg"
				alt=""
			/>
			<img
				className="absolute size-[var(--size-mobile)] lg:size-[var(--size)] z-2 bottom-[var(--spacing)] right-[var(--spacing)]"
				src="/icons/vertical_lines.svg"
				alt=""
			/>
		</>
	);
};

const LargeImageCta = ({
	topEyebrow,
	bottomEyebrow,
	background,
	blurb,
	buttons,
	heading,
}: LargeImageCtaProps) => {
	return (
		<Slice className="py-60 lg:py-120">
			<div
				style={
					{
						"--spacing": "2.4rem",
						"--spacing-mobile": "1.6rem",
						"--size": "4rem",
						"--size-mobile": "2rem",
					} as React.CSSProperties
				}
				className="lg:h-740 h-600 max-h-screen relative rounded-xl text-white overflow-hidden w-full flex-center"
			>
				<CornerImages />
				<div className="absolute whitespace-nowrap text-14-mono top-26 md:top-32 z-2 left-1/2 -translate-x-1/2">
					{topEyebrow && <h2>{topEyebrow}</h2>}
				</div>
				<div className="relative flex-center flex-col gap-12 z-2 lg:px-0 px-margin-1 ">
					<h2 className="lg:text-64 md:text-48 text-center text-32 font-bold">
						{heading}
					</h2>
					<p className="lg:text-16 text-14 text-center md:w-[65%] opacity-64">
						{blurb}
					</p>
					<div className="flex flex-col md:flex-row gap-y-8 gap-16">
						{buttons.map((button, index) => (
							<Button
								className="!rounded-full"
								hideIcon={index > 0}
								variant={index === 0 ? "dark" : "glass"}
								key={button.label}
								{...button}
							/>
						))}
					</div>
				</div>
				<img
					src={background}
					alt=""
					className="absolute inset-0 size-full z-1"
				/>
				<div className="absolute text-14-mono bottom-26 md:bottom-32 left-1/2 -translate-x-1/2 z-2">
					{bottomEyebrow && <h2>{bottomEyebrow}</h2>}
				</div>
			</div>
		</Slice>
	);
};

export default LargeImageCta;
