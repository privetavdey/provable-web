import type { Link } from "@/types/data";

interface LinkListProps {
	heading: string;
	links: Link[];
}

interface FooterLinkItemProps {
	link: Link;
}

function FooterLinkItem({ link }: FooterLinkItemProps) {
	return (
		<li>
			<a
				className="opacity-48 inline-block py-4 after:block relative after:absolute after:-bottom-1 after:left-0 after:right-0 after:w-full hover:after:scale-x-100 after:h-[.5px] after:bg-black after:duration-750 after:ease-quint-out after:scale-x-0 after:origin-left hover:opacity-100 duration-150 ease-quad-out"
				href={link.href}
			>
				{link.label}
			</a>
		</li>
	);
}

export default function FooterLinkList({ heading, links }: LinkListProps) {
	return (
		<div className="text-12-mono uppercase font-mono">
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
