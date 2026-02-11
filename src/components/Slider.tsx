"use client";

import cx from "classix";
import useEmblaCarousel from "embla-carousel-react";

interface SliderProps {
	children: React.ReactNode;
	className?: string;
	emblaOptions?: Parameters<typeof useEmblaCarousel>[0];
}

export default function Slider({
	children,
	className,
	emblaOptions = {},
}: SliderProps) {
	const [emblaRef] = useEmblaCarousel({
		active: false,
		align: "start",
		breakpoints: {
			"(max-width: 768px)": {
				active: true,
			},
		},
		...emblaOptions,
	});

	return (
		<div ref={emblaRef} className={cx("overflow-hidden", className)}>
			<div className="flex gap-8 md:gap-16 justify-start">{children}</div>
		</div>
	);
}
