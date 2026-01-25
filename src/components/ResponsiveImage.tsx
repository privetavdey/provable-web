import cx from "classix";

interface ResponsiveImageProps {
	src: {
		desktop: string;
		tablet: string;
		mobile: string;
	};
	className?: string;
	alt: string;
}
export default function ResponsiveImage({
	src,
	className,
	alt,
}: ResponsiveImageProps) {
	return (
		<>
			<img
				src={src.desktop}
				alt={alt}
				className={cx("w-full h-auto hidden lg:block", className)}
			/>
			<img
				src={src.tablet}
				alt={alt}
				className={cx("w-full h-auto hidden md:block lg:hidden", className)}
			/>
			<img
				src={src.mobile}
				alt={alt}
				className={cx("w-full h-auto md:hidden lg:hidden", className)}
			/>
		</>
	);
}
