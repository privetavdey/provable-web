import Slice from "@/components/Slice";
import type { ContentfulImage } from "@/types/data";
import Link from "next/link";
import ArrowRight from "../ArrowRight";

interface BannerLinkProps {
	description: string;
	label: string;
	icon: string;
	href: string;
}
interface LinkRowBannerProps {
	heading: string;
	links: BannerLinkProps[];
	background: ContentfulImage;
}

const LinkSection = ({ description, label, icon, href }: BannerLinkProps) => {
	return (
		<Link href={href} className="flex flex-col gap-8">
			{icon && <img className="w-24 mb-20 h-auto" src={icon} alt={label} />}

			<div className="flex items-center gap-8">
				<h3 className="text-20 font-bold">{label}</h3>
				<ArrowRight className="size-20 translate-y-1 text-white opacity-50" />
			</div>
			<p className="lg:text-16 text-14 mt-8 font-medium opacity-65">
				{description}
			</p>
		</Link>
	);
};

const LinkRowBanner = ({ heading, links, background }: LinkRowBannerProps) => {
	return (
		<Slice>
			<div className="text-white p-32 relative overflow-hidden rounded-lg is-white-glass">
				{heading && (
					<h2 className="text-14-mono relative z-2 mb-32">{heading}</h2>
				)}
				<div className="flex md:flex-row flex-col gap-40 relative z-2 justify-between">
					{links.map((link) => (
						<LinkSection key={link.label} {...link} />
					))}
				</div>
				<img
					src={background}
					alt=""
					className="size-full absolute inset-0 object-cover z-1"
				/>
			</div>
		</Slice>
	);
};

export default LinkRowBanner;
