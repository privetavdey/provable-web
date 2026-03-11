export default function ChevronDown({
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
			<title>Arrow Down</title>
			<path
				d="M8 10.5L11 7.5V5.5L8 8.5L5 5.5V7.5L8 10.5Z"
				fill="currentColor"
			/>
		</svg>
	);
}
