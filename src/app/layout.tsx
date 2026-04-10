import "@app/globals.css";

import { fontVariables } from "@/lib/fonts";
import { baseMetadata } from "@/lib/metadata";
import Scroll from "@components/Scroll";
import Navbar from "@/components/Nav/Navbar";
import Footer from "@/components/Footer/Footer";
import { StaggerProvider } from "@/lib/animation";
import { getLatestPost } from "@/lib/blog";
import AgentationWidget from "@/components/AgentationWidget";

export const metadata = baseMetadata;

export default async function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	const featuredArticle = await getLatestPost();

	return (
		<html lang="en">
			<body
				className={`antialiased ${fontVariables} font-sans text-offblack bg-[#F4F4F4] text-16`}
			>
				<StaggerProvider>
					<Navbar featuredArticle={featuredArticle} />
					<Scroll>{children}</Scroll>
					<Footer />
					<AgentationWidget />
				</StaggerProvider>
			</body>
		</html>
	);
}
