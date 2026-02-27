interface ContentSectionsProps {
	sections: {
		_type: string;
		colSpan?: number;
		[key: string]: unknown;
	}[];
	// biome-ignore lint/suspicious/noExplicitAny: slice components have varying prop types
	components: Record<string, React.ComponentType<any>>;
}

const colSpanMap: Record<number, string> = {
	2: "lg:col-span-2",
	3: "lg:col-span-3",
};

export default function ContentSections({
	sections,
	components,
}: ContentSectionsProps) {
	return (
		<div
			className="contents"
			key={sections.map((section) => section._type).join("-")}
		>
			{sections.map((section, i) => {
				const Component = components[section._type];
				if (!Component) {
					console.warn(`Component ${section._type} not found`);
					return null;
				}
				const { colSpan, ...rest } = section;
				const spanClass = colSpan ? colSpanMap[colSpan] : undefined;
				if (spanClass) {
					return (
						<div className={spanClass} key={`${section._type}-${i}`}>
							<Component {...rest} />
						</div>
					);
				}
				return <Component {...rest} key={`${section._type}-${i}`} />;
			})}
		</div>
	);
}
