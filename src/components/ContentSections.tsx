interface ContentSectionsProps {
	sections: {
		_type: string;
		[key: string]: unknown;
	}[];
	// biome-ignore lint/suspicious/noExplicitAny: slice components have varying prop types
	components: Record<string, React.ComponentType<any>>;
}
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
				return <Component {...section} key={`${section._type}-${i}`} />;
			})}
		</div>
	);
}
