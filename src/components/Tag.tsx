import cx from "classix";

export default function Tag({
	icon,
	label,
	className,
}: {
	icon: string;
	label: string;
	className?: string;
}) {
	return (
		<div
			data-tag
			className={cx(
				"border-white/16 z-4 border py-13 rounded-md shadow-glow border-white backdrop-blur-xl gap-y-3 w-150 flex flex-col justify-center px-10 py-5 rounded-full bg-gradient-to-b from-[#07050414]/8 to-[#0705040A]/4",
				className,
			)}
		>
			<img
				src={`/icons/${icon}.svg`}
				alt={label}
				className="mx-auto w-30 h-auto"
			/>
			<span className="text-12-mono opacity-85 font-mono text-center uppercase">
				{label}
			</span>
		</div>
	);
}
