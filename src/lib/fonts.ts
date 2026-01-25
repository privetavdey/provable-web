import localFont from "next/font/local";

// Innovator Grotesk font family with multiple weights and styles
export const innovatorGrotesk = localFont({
	src: [
		{
			path: "../../public/fonts/InnovatorGrotesk-Regular.woff2",
			weight: "400",
			style: "normal",
		},
		{
			path: "../../public/fonts/InnovatorGrotesk-Medium.woff2",
			weight: "500",
			style: "normal",
		},
		{
			path: "../../public/fonts/InnovatorGrotesk-Bold.woff2",
			weight: "700",
			style: "normal",
		},
		{
			path: "../../public/fonts/InnovatorGrotesk-RegularItalic.woff2",
			weight: "400",
			style: "italic",
		},
		{
			path: "../../public/fonts/InnovatorGrotesk-MediumItalic.woff2",
			weight: "500",
			style: "italic",
		},
		{
			path: "../../public/fonts/InnovatorGrotesk-BoldItalic.woff2",
			weight: "700",
			style: "italic",
		},
	],
	variable: "--font-innovator-grotesk",
	display: "swap",
});

// Provable Mono font family with normal and medium weights
export const provableMono = localFont({
	src: [
		{
			path: "../../public/fonts/ABCDiatypeMono-Medium.woff2",
			weight: "400",
			style: "normal",
		},
	],
	variable: "--font-provable-mono",
	display: "swap",
});

// Export all font variables for easy access
export const fontVariables = `${innovatorGrotesk.variable} ${provableMono.variable}`;
