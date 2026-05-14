import { useMenuStore } from "@/stores/menuStore";
import ChevronDown from "../ChevronDown";
import cx from "classix";

export default function NavDropdownItem({
	index,
	label,
	isScrolledDown,
}: {
	index: number;
	label: string;
	isScrolledDown: boolean;
}) {
	const { setActivePanel, activePanel } = useMenuStore();
	const isActive = activePanel === index;

	const handleMouseOver = (panel: number) => {
		if (activePanel === panel) return;
		setActivePanel(panel);
	};

	return (
		<li key={label}>
			<button
				onMouseOver={() => handleMouseOver(index)}
				onFocus={() => handleMouseOver(index)}
				data-nav-dropdown-trigger
				className={cx(
					"uppercase flex relative isolate items-center group duration-150 pl-12 pr-8 pt-6 pb-7 ease-quad-out gap-2",
				)}
				type="button"
			>
				<div className="z-10 translate-y-1 relative duration-150 ease-quint-out">
					{label}
				</div>
				<ChevronDown
					className={cx(
						"size-16 z-10 relative duration-150 ease-quint-out",
						!isScrolledDown ? "text-white/50" : "text-black/50",
						isActive && "rotate-180",
					)}
				/>
				<div
					className={cx(
						"opacity-0 absolute inset-0 ease-quint-out scale-105 size-full z-0 duration-150 rounded-[1.2rem] group-hover:opacity-100 group-hover:!scale-100",
						isScrolledDown ? "bg-black/12" : "bg-white/16",
						isActive && "opacity-100 !scale-100",
					)}
				/>
			</button>
		</li>
	);
}
