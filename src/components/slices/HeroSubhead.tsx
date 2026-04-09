"use client";

import { useAnimateAlpha } from "@/lib/animation/animateAlpha";

interface HeroSubheadProps {
	subhead: string;
}

export default function HeroSubhead({ subhead }: HeroSubheadProps) {
	const { ref: h2Ref } = useAnimateAlpha();

	return (
		<h2
			ref={h2Ref as React.RefObject<HTMLHeadingElement>}
			className="text-[1.9rem] md:text-[2rem] lg:text-[2.2rem] font-medium !leading-[1.3] tracking-[-0.06rem] lg:tracking-[-0.066rem]"
		>
			{subhead}
		</h2>
	);
}
