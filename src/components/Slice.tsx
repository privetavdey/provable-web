import cx from "classix";

export default function Slice({
	children,
	className = "",
	unconstrained = false,
	_type,
}: {
	children?: React.ReactNode;
	className?: string;
	unconstrained?: boolean;
	_type?: string;
}) {
	return (
		<section
			className={cx(
				"w-full max-w-[1536px] mx-auto",
				!unconstrained && "px-margin-1 grid-contain",
				className,
			)}
		>
			{children}
		</section>
	);
}
