export default function ArrowRight({
	className,
	...rest
}: {
	className: string;
}) {
	return (
		<svg
			width="16"
			height="16"
			viewBox="0 0 16 16"
			fill="none"
			className={className}
			xmlns="http://www.w3.org/2000/svg"
			{...rest}
		>
			<title>Arrow Right</title>
			<path
				d="M10.5 7.99997L7.50002 11H5.5L8.50004 7.99997L5.5 5H7.50002L10.5 7.99997Z"
				fill="currentColor"
			/>
		</svg>
	);
}
