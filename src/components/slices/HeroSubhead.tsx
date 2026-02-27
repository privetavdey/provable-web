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
			className="lg:text-24  font-medium !leading-[1.3]"
		>
			{subhead}
		</h2>
	);
}
