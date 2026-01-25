import "@app/globals.css";
import "lenis/dist/lenis.css";

import { fontVariables } from "@/lib/fonts";
import { baseMetadata } from "@/lib/metadata";
import Scroll from "@components/Scroll";
import Navbar from "@/components/Nav/Navbar";
import Footer from "@/components/Footer/Footer";
import { StaggerProvider } from "@/lib/animation";

export const metadata = baseMetadata;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`antialiased ${fontVariables} font-sans text-offblack bg-[#F4F4F4] text-16`}
      >
        <StaggerProvider>
          <Navbar />
          <Scroll>{children}</Scroll>
          <Footer />
        </StaggerProvider>
      </body>
    </html>
  );
}
