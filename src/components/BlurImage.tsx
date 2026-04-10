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
		<div className="relative w-full h-full overflow-hidden">
			{/* Blur placeholder — always rendered, fades out after load */}
			{blurDataURL && (
				<img
					src={blurDataURL}
					alt=""
					aria-hidden
					className={`absolute inset-0 w-full h-full object-cover scale-110 blur-[20px] transition-opacity duration-700 ease-quad-out ${loaded ? "opacity-0" : "opacity-100"} ${className}`}
				/>
			)}
			{/* Skeleton pulse when no blurDataURL */}
			{!blurDataURL && !loaded && (
				<div className="absolute inset-0 bg-black/4 animate-pulse" />
			)}
			{/* Real image — fades in and un-blurs */}
			<img
				ref={imgRef}
				src={src}
				alt={alt}
				loading="lazy"
				onLoad={() => setLoaded(true)}
				className={`w-full h-full object-cover transition-[opacity,filter,transform] duration-700 ease-quad-out ${loaded ? "opacity-100 blur-0 scale-100" : "opacity-0 blur-[8px] scale-[1.02]"} ${className}`}
			/>
		</div>
	);
}
