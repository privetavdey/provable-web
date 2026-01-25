import { useMenuStore } from "@/stores/menuStore";
import ArrowRight from "../ArrowRight";
import cx from "classix";

export default function NavDropdownItem({
	index,
	label,
}: {
	index: number;
	label: string;
}) {
	const { setActivePanel, activePanel } = useMenuStore();

	const handleMouseOver = (panel: number) => {
		setActivePanel(panel);
	};
	const handleMouseLeave = () => {
		setActivePanel(null);
	};

	return (
		<li key={label}>
			<button
				onMouseOver={() => handleMouseOver(index)}
				onMouseLeave={handleMouseLeave}
				onFocus={() => handleMouseOver(index)}
				onBlur={handleMouseLeave}
				className={cx(
					"uppercase flex relative items-center group duration-200 px-15 py-7 ease-quad-out gap-2",
					activePanel === index && "text-white",
				)}
				type="button"
			>
				<div className="z-2 translate-y-1 relative">{label}</div>
				<ArrowRight
					className={cx(
						"size-16 translate-y-1 z-2 relative duration-300 ease-quint-out -translate-y-1 rotate-90",
						activePanel === index && "!-scale-x-100",
					)}
				/>
				<div
					className={cx(
						"from-black/72 opacity-0 bg-linear-to-b to-black/88 absolute inset-0 ease-quint-out scale-105 size-full z-1 duration-500 rounded-[1.2rem] backdrop-blur-[32px]",
						activePanel === index && "opacity-64 !scale-100",
					)}
				/>
			</button>
		</li>
	);
}
