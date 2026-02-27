"use client";

import { useCallback, useState } from "react";

export default function BlurImage({
	src,
	alt,
	blurDataURL,
	className = "",
}: {
	src: string;
	alt: string;
	blurDataURL?: string;
	className?: string;
}) {
	const [loaded, setLoaded] = useState(false);

	const imgRef = useCallback((img: HTMLImageElement | null) => {
		if (img?.complete && img.naturalWidth > 0) setLoaded(true);
	}, []);

	return (
		<div className="relative w-full h-full">
			{blurDataURL && !loaded && (
				<img
					src={blurDataURL}
					alt=""
					aria-hidden
					className={`absolute inset-0 w-full h-full object-cover ${className}`}
				/>
			)}
			<img
				ref={imgRef}
				src={src}
				alt={alt}
				loading="lazy"
				onLoad={() => setLoaded(true)}
				className={`w-full h-full object-cover transition-opacity duration-500 ease-quad-out ${loaded ? "opacity-100" : "opacity-0"} ${className}`}
			/>
		</div>
	);
}
