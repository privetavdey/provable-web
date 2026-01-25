import data from "@/lib/data";

export default function FooterSocialIcons() {
	return (
		<ul className="flex lg:col-start-6 gap-x-16 items-center">
			{data.footer.socials.map((social) => (
				<li key={social.type}>
					<a href={social.href} target="_blank" rel="noopener noreferrer">
						<img
							className="size-23"
							src={`/icons/${social.type}.svg`}
							alt={social.type}
						/>
					</a>
				</li>
			))}
		</ul>
	);
}
