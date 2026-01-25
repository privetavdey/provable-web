import styles from "./accordion.module.css";
import cx from "classix";
import Button from "../Button";
import type { ReactNode } from "react";
import ArrowRight from "../ArrowRight";

interface AccordionProps {
	title: string;
	children: ReactNode;
	name: string;
	class?: string;
	headingClass?: string;
	panelClass?: string;
}

export default function Accordion({
	title,
	children,
	name,
	class: className = "",
	headingClass: headingClassName = "",
	panelClass: panelClassName = "",
}: AccordionProps) {
	return (
		<details
			className={`${styles.accordion} ${className} border-b-black/8 border-b `}
			name={name}
		>
			<summary
				className={cx(
					headingClassName,
					"py-21 justify-between px-16 flex items-center gap-15",
				)}
			>
				<div className="text-12-mono opacity-88 font-mono uppercase">
					{title}
				</div>

				<ArrowRight
					data-accordion="icon"
					className="!text-black size-20 rotate-90 -translate-y-1"
				/>
			</summary>
			<div
				data-accordion="panel"
				className={cx("border-b border-b-white/20", panelClassName)}
			>
				<div data-accordion="content">{children}</div>
			</div>
		</details>
	);
}
