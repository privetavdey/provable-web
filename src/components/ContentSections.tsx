import type { ComponentType, JSX } from "react";

interface ContentSectionsProps {
  sections: {
    _type: string;
    [key: string]: any;
  }[];
  components: {
    [key: string]: (props: any) => JSX.Element;
  };
}
export default function ContentSections({
  sections,
  components,
}: ContentSectionsProps) {
  return (
    <div key={sections.map((section) => section._type).join("-")}>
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
