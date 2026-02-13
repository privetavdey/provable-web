import data from "@/lib/data";
import { useMenuStore } from "@/stores/menuStore";
import ContentSections from "../ContentSections";
import Accordion from "../Accordion/Accordion";
import cx from "classix";
import { useEffect } from "react";

export default function MobileNavPanel({
	components,
	panels,
}: {
	// biome-ignore lint/suspicious/noExplicitAny: slice components have varying prop types
	components: Record<string, React.ComponentType<any>>;
	panels?: {
		label: string;
		sections: { _type: string; [key: string]: unknown }[];
		[key: string]: unknown;
	}[];
}) {
	const { menuOpen } = useMenuStore();
	const year = new Date().getFullYear();

	useEffect(() => {
		document.body.style.overflow = menuOpen ? "hidden" : "";
		return () => {
			document.body.style.overflow = "";
		};
	}, [menuOpen]);

	return (
		<div
			className={cx(
				"rounded-t-md md:!hidden justify-between flex flex-col md:absolute top-[calc(var(--nav-height)+1.6rem)] h-[calc(100lvh-var(--nav-height))] left-0 pb-16 md:left-margin-1 md:right-margin-1 overflow-y-auto z-10 backdrop-blur-[32px]  bg-white/80 shadow-glass-bright lg:right-auto right-0",
				// activePanel !== index ? "lg:hidden" : "block",
				menuOpen ? "flex" : "hidden",
			)}
		>
			<div>
				{(panels ?? data.navbar.panels).map((panel) => (
					<Accordion
						name="nav-panel"
						title={panel.label}
						key={panel.label}
						{...panel}
					>
						<div className="pt-16 px-16 flex flex-col gap-y-16 pb-20">
							<ContentSections
								sections={panel.sections}
								components={components}
							/>
						</div>
					</Accordion>
				))}
			</div>
			<div className="mt-64 px-16">
				<div className="text-12-mono uppercase font-mono">
					<div className="mb-32 opacity-50">© Provable {year}</div>
					<img
						src="/branding/logo_gradient.svg"
						alt="Logo"
						className="w-full h-auto"
					/>
				</div>
			</div>
		</div>
	);
}
