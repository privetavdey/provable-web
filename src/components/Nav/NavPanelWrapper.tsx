import { useMenuStore } from "@/stores/menuStore";
import cx from "classix";

export default function NavPanelWrapper({
	children,
	index,
}: {
	children: React.ReactNode;
	index: number;
}) {
	const { activePanel } = useMenuStore();

	return (
		<div
			data-index={index}
			data-active={activePanel === index}
			className={cx(
				"md:absolute top-[var(--nav-height)] left-0 md:left-margin-1 md:right-margin-1 z-10 lg:right-auto right-0 pt-[1.6rem]",
				activePanel !== index ? "md:hidden" : "block",
			)}
		>
			<div
				className={cx(
					"md:rounded-md lg:flex-row flex-col flex gap-16 p-8 backdrop-blur-[32px] bg-white/80 shadow-[0_0_40px_0_rgba(255,255,255,0.44)_inset]",
				)}
			>
				{children}
			</div>
		</div>
	);
}
