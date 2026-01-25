import cx from "classix";

interface GradientMaskProps {
	className?: string;
	position: "top" | "bottom";
}

export default function GradientMask({
	className,
	position,
}: GradientMaskProps) {
	return (
		<div
			className={cx(
				"w-full bg-gradient-to-b absolute left-0 right-0 from-[#F4F4F4] to-transparent",
				position === "top" && "top-0",
				position === "bottom" && "bottom-0 -scale-y-100",
				className,
			)}
		/>
	);
}
