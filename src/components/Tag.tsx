import cx from "classix";

export default function Tag({
	icon,
	label,
	className,
}: {
	icon: string | string[];
	label: string;
	className?: string;
}) {
	const icons = Array.isArray(icon) ? icon : [icon];
	return (
		<div
			data-tag
			className={cx(
				"z-4 flex flex-col items-center justify-center w-[148px] h-[88px] px-16 py-24 gap-12 rounded-[24px] border border-white bg-gradient-to-b from-[rgba(7,5,4,0.02)] to-[rgba(7,5,4,0.01)] backdrop-blur-[20px] shadow-[0px_12px_24px_0px_white]",
				className,
			)}
		>
			<div className="flex items-center justify-center gap-2">
				{icons.map((ic) => (
					<img
						key={ic}
						src={`/icons/${ic}.svg`}
						alt=""
						className="w-24 h-24"
					/>
				))}
			</div>
			<span className="text-12-mono opacity-85 font-mono text-center uppercase">
				{label}
			</span>
		</div>
	);
}
