import { useMenuStore } from "@/stores/menuStore";
import cx from "classix";
import Cross from "../Icons/Cross";

export default function MenuButton({
	isScrolledDown,
}: {
	isScrolledDown: boolean;
}) {
	const { menuOpen, setMenuOpen } = useMenuStore();

	const handleClick = () => {
		setMenuOpen(!menuOpen);
	};

	return (
		<button
			type="button"
			className={
				"outline lg:hidden outline-solid outline-white/30 bg-white/8 py-8 px-17 rounded-full flex flex-col inset-shadow-white/20 w-48 flex-center inset-shadow-sm backdrop-blur-sm relative"
			}
			onClick={handleClick}
		>
			<div
				className={cx(
					"flex flex-col gap-2 transition-opacity duration-150 ease-quint-out",
					menuOpen ? "opacity-0" : "",
				)}
			>
				{Array.from({ length: 3 }).map((_, index) => (
					<div
						// biome-ignore lint/suspicious/noArrayIndexKey: static decorative bars
						key={index}
						className={cx(
							"w-14 h-[.15rem] ",
							isScrolledDown ? "bg-black" : "bg-white",
						)}
					/>
				))}
			</div>

			<Cross
				className={cx(
					"w-16 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-auto transition-opacity duration-150 ease-quint-out",
					menuOpen ? "opacity-100" : "opacity-0",
				)}
			/>
		</button>
	);
}
