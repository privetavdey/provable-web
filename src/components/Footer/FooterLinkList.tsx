import type { Link } from "@/types/data";
import { useAnimateAlpha } from "@/lib/animation/animateAlpha";

interface LinkListProps {
	heading: string;
	links: Link[];
}

interface FooterLinkItemProps {
	link: Link;
}

function FooterLinkItem({ link }: FooterLinkItemProps) {
	const { ref } = useAnimateAlpha();

	return (
		<li ref={ref as React.RefObject<HTMLLIElement>}>
			<a
				className="opacity-48 inline-block after:block relative after:absolute after:-bottom-1 after:left-0 after:right-0 after:w-full hover:after:scale-x-100 after:h-[.5px] after:bg-black after:duration-750 after:ease-quint-out after:scale-x-0 after:origin-left hover:opacity-100 duration-350 ease-quad-out"
				href={link.href}
			>
				{link.label}
			</a>
		</li>
	);
}

export default function FooterLinkList({ heading, links }: LinkListProps) {
	const { ref } = useAnimateAlpha();
	return (
		<div
			ref={ref as React.RefObject<HTMLDivElement>}
			className="text-12-mono uppercase font-mono"
		>
			<h3 className="mb-16">{heading}</h3>
			{links.length > 0 && (
				<ul className="flex flex-col gap-16">
					{links.map((link) => (
						<FooterLinkItem key={link.label} link={link} />
					))}
				</ul>
			)}
		</div>
	);
}
