export default function Chip({
	label,
	tag = "li",
}: {
	label: string;
	tag?: "li" | "div";
}) {
	const Component = tag;

	return (
		<Component className="bg-[#EBEBEB] rounded-full px-16 py-10 md:text-12-mono text-12-mono font-mono uppercase text-black/50 list-none">
			<div className="translate-y-1">{label}</div>
		</Component>
	);
}
