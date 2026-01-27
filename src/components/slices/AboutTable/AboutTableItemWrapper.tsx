export default function AboutTableItemWrapper({
	heading,
	children,
}: {
	heading: string;
	children: React.ReactNode;
}) {
	return (
		<li className="flex items-start lg:flex-row flex-col gap-y-32">
			<h2 className="text-12-mono lg:translate-y-2 opacity-50 font-mono uppercase w-320 shrink-0">
				{heading}
			</h2>

			{children}
		</li>
	);
}
