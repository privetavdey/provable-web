import Button from "@/components/Button";
import AboutTableItemWrapper from "./AboutTableItemWrapper";
import type { ContentfulImage, LinkButton } from "@/types/data";

interface TextWithImageProps {
	heading: string;
	blurb: string;
	cta: LinkButton;
	subhead: string;
	secondaryText: string;
	image: ContentfulImage;
}

export default function TextWithImage_Legacy({
	heading,
	blurb,
	cta,
	secondaryText,
	image,
	subhead,
}: TextWithImageProps) {
	return (
		<AboutTableItemWrapper heading={subhead}>
			<div className="flex md:flex-row flex-col-reverse mt-42 md:mt-0 gap-y-100 items-start gap-50 justify-between w-full">
				<div className="lg:w-570 md:max-w-[65%] lg:!text-wrap md:text-balance pb-120 lg:pb-52">
					<h3 className="text-24 font-bold lg:text-32">{heading}</h3>
					<p className="opacity-65 mt-14">{blurb}</p>
					<div className="mt-24 flex items-center gap-16">
						{cta?.label && <Button label={cta.label} variant={cta.variant} />}
						{secondaryText && (
							<p className="text-12-mono opacity-64 font-mono uppercase">
								{secondaryText}
							</p>
						)}
					</div>
				</div>
				<img
					src={image}
					alt={heading}
					className="w-180 shrink-0 md:m-0 mx-auto lg:w-150 h-auto"
				/>
			</div>
		</AboutTableItemWrapper>
	);
}
