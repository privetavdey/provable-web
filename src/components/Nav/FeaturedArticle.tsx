export default function FeaturedArticle({
	href,
	category,
	thumbnail,
	title,
}: {
	href: string;
	category: string;
	thumbnail: string;
	title: string;
}) {
	return (
		<article className="mt-8 mb-8 lg:mt-16 lg:mb-16">
			<a href={href} className="lg:pl-16 block">
				<div className="text-12-mono mb-16 opacity-50 font-mono uppercase">
					featured
				</div>
				<div className="flex items-center gap-24">
					<img
						src={thumbnail}
						className="aspect-[16/9] h-64 lg:h-96 object-cover rounded-sm overflow-hidden"
						alt={title}
					/>
					<div>
						<div className="text-12-mono mb-8 opacity-50 font-mono uppercase">
							{category}
						</div>
						<h3 className="font-semibold">{title}</h3>
					</div>
				</div>
			</a>
		</article>
	);
}
