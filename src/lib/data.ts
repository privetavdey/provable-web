export default {
	footer: {
		heading: "Stay in the loop",
		blurb: "Subscribe for the latest news & updates",
		socials: [
			{
				type: "x",
				href: "https://x.com/provablehq",
			},
			{
				type: "discord",
				href: "https://discord.gg/aleo",
			},
		],
		linkGroups: [
			{
				heading: "Developers",
				links: [
					{
						label: "Overview",
						href: "",
					},
					{
						label: "Leo",
						href: "",
					},
					{
						label: "snarkOS",
						href: "",
					},
					{
						label: "snarkVM",
						href: "",
					},
					{
						label: "SDK",
						href: "https://www.provable.tools/",
					},
					{
						label: "Wallet Adapter",
						href: "",
					},
					{
						label: "ARCs",
						href: "",
					},
					{
						label: "Explorer",
						href: "",
					},
				],
			},
			{
				heading: "Products",
				links: [
					{
						label: "Overview",
						href: "",
					},
					{
						label: "Shield",
						href: "",
					},
					{
						label: "Explorer",
						href: "",
					},
				],
			},
			{
				heading: "Updates",
				links: [
					{
						label: "Blog",
						href: "",
					},
					{
						label: "@provableHQ",
						href: "",
					},
					{
						label: "Discord",
						href: "",
					},
				],
			},
			{
				heading: "Company",
				links: [
					{
						label: "About",
						href: "",
					},
					{
						label: "Careers",
						href: "https://provable.com/careers",
					},
					{
						label: "Press Kit",
						href: "",
					},
					{
						label: "Brand Guidelines",
						href: "",
					},
					{
						label: "Contact Us",
						href: "",
					},
				],
			},
		],
		legalLinks: [
			{
				label: "Privacy Policy",
				href: "",
			},
			{
				label: "Terms of Service",
				href: "",
			},
			{
				label: "Cookies Settings",
				href: "",
			},
		],
	},
	navbar: {
		cta: {
			label: "We're hiring",
			href: "/careers",
		},
		panels: [
			{
				label: "Products",
				gridClassName: "md:grid-cols-2",
				sections: [
					{
						_type: "linkGrid",
						heading: "Our Apps",
						blurb: "Discover how Provable brings privacy to the world",
						colSpan: 2,
						links: [],
					},
					{
						_type: "productCard",
						heading: "Shield",
						title: "Privacy first-hand",
						blurb:
							"Secure wallet for managing assets and interacting with Aleo",
						href: "https://shield.app/",
						background: "navigation/explorer-bg.webp",
						image: "galileo/shield_navigation.png",
						imageClassName: "right-27 top-32 w-[35%]",
						iconClassName: "h-28 w-auto",
						productIcon: "shield-logo-white",
					},
					{
						_type: "productCard",
						heading: "Explorer",
						title: "Navigate the blockchain",
						blurb: "Let people stay in control of their data.",
						href: "https://explorer.provable.com/",
						background: "navigation/wallet-bg.webp",
						image: "developer/developer_explorer_media.png",
						imageClassName: "right-0 top-0 w-[80%] translate-x-[45%]",
						productIcon: "explorer_white",
					},
				],
			},
			{
				label: "Developers",
				gridClassName:
					"md:grid-cols-3 pb-24 lg:w-[min(1440px,calc(100vw-40px))]",
				sections: [
					{
						_type: "linkGrid",
						heading: "Leo",
						size: "small",
						blurb: "A purpose-built language for ZK applications",
						links: [
							{
								label: "Playground",
								description:
									"Interactive environment to write and test Leo code",
								href: "https://play.leo-lang.org/",
								icon: "playground",
							},
							{
								label: "Workshop",
								description: "Hands-on learning resources for ZK programming",
								href: "https://github.com/ProvableHQ/leo",
								icon: "workshop",
							},
							{
								label: "Documentation",
								description: "Comprehensive guides for Leo developers",
								href: "https://docs.leo-lang.org/",
								icon: "documentation",
							},
						],
					},
					{
						_type: "linkGrid",
						heading: "Developer Ecosystem",
						size: "large",
						colSpan: 2,
						borderLeft: true,
						blurb: "Learn more about Provable's tools for developers",
						links: [
							{
								label: "snarkOS",
								description:
									"The operating system powering Aleo's private blockchain",
								href: "https://github.com/ProvableHQ/snarkOS",
								icon: "snark_os",
							},
							{
								label: "snarkVM",
								description:
									"Execute zero-knowledge proofs with efficiency and security",
								href: "https://github.com/ProvableHQ/snarkVM",
								icon: "snark_vm",
							},
							{
								label: "SDK",
								description:
									"Complete toolkit for building ZK first apps on Aleo",
								href: "https://www.provable.tools/",
								icon: "sdk",
							},
							{
								label: "Wallet Adapter",
								description: "Connect applications to Aleo wallets seamlessly",
								href: "https://www.provable.tools/",
								icon: "wallet_adapter",
							},
							{
								label: "ARCs",
								description:
									"Standards ensuring consistent, interoperable applications",
								href: "https://github.com/ProvableHQ/ARCs",
								icon: "arcs",
							},
							{
								label: "Explorer",
								description:
									"Navigate and analyze activity on the Aleo blockchain",
								href: "https://explorer.provable.com/",
								icon: "explorer",
							},
						],
					},
				],
			},
			{
				label: "Updates",
				gridClassName: "md:grid-cols-2 md:max-w-[1006px]",
				sections: [
					{
						_type: "linkGrid",
						heading: "Blog",
						href: "/blog",
						blurb: "Stay up to date with ecosystem news",
						featured: {
							href: "/blog/shield-wallet-announcement",
							category: "Releases",
							thumbnail: "/images/nav_placeholder.jpg",
							title: "Announcing snarkOS v3.6.x",
						},
						links: [
							{
								label: "Latest",
								description: "Provable Shield: Privacy Meets Usability",
								href: "/blog/shield-wallet-announcement",
								icon: "documentation",
							},
						],
					},
					{
						_type: "communityCards",
						cards: [
							{
								type: "x",
								href: "https://x.com/provablehq",
								logo: "x.svg",
								handle: "@ProvableHQ",
								heading: "Follow us on X",
								background: "/images/navigation/Vector.svg",
							},
							{
								type: "discord",
								href: "https://discord.gg/aleo",
								logo: "discord.svg",
								heading: "Join our Discord",
								handle: "450K+ members",
								background: "/images/navigation/Vector.svg",
							},
						],
					},
				],
			},
			{
				label: "Company",
				gridClassName: "md:grid-cols-2",
				sections: [
					{
						_type: "linkGrid",
						heading: "Company",
						blurb: "Building the future of private technology",
						links: [
							{
								label: "Careers",
								description: "Join our team and build the future",
								href: "/careers",
							},
							{
								label: "Terms",
								description: "Our terms and conditions of service",
								href: "/termsofuse",
							},
							{
								label: "Privacy",
								description: "How we handle and protect your data",
								href: "/privacy",
							},
						],
					},
					{
						_type: "largeImageCard",
						subhead: "Privacy is the next frontier",
						heading: "Help us build the future of private technology",
						background: "/images/navigation/hiring-bg.webp",
						cta: {
							label: "Join our team",
							href: "/careers",
						},
					},
				],
			},
		],
	},
	slices: [
		{
			_type: "hero",
			leftText: "Your Money",
			rightText: "Your Rules",
			subhead:
				"We are building tools, infrastructure and applications for a private-by-default world.",
			cta: {
				label: "Explore the ecosystem",
				href: "",
			},
			callouts: [
				{
					heading: "Shield",
					blurb:
						"The most private way to move stablecoins\u2014whether $100 or $100M",
					href: "",
					icon: "/icons/shield-logo-white.svg",
				},
				{
					heading: "Explorer",
					blurb: "Navigate and analyze activity on the Aleo blockchain",
					href: "https://explorer.provable.com/",
					icon: "/icons/explorer_white.svg",
				},
				{
					heading: "Leo",
					blurb: "A purpose-built language for zero-knowledge applications",
					href: "https://www.leo-lang.org/",
					icon: "/icons/leo.svg",
				},
			],
		},
		{
			_type: "shield",
			heading: "Shield",
			subheading:
				"The most private way to move stablecoins\u2014whether $100 or $100M",
			button: {
				label: "Download Shield",
				href: "https://shield.app/",
			},
		},
		{
			_type: "aleo",
			subheading:
				"Gain insights with Provable's Explorer, a tool to seamlessly navigate and analyze activity on the Aleo blockchain.",
			button: {
				label: "Start exploring",
			},
			tags: [
				{ label: "Everything about aleo", icon: "aleo_lettermark" },
				{ label: "Quick and efficient", icon: "lightning" },
			],
		},
		{
			_type: "leo",
			subheading: "A purpose-built language for zero-knowledge applications",
			button: {
				label: "Try out the tools",
				href: "",
			},
			tags: [
				{ label: "Plugins for IDE of your choice", icon: "block" },
				{ label: "Open-source", icon: "target" },
				{ label: "Seamless aleo integration", icon: "puzzle-rewards" },
				{ label: "Intuitive syntax", icon: "programs" },
			],
			lists: [
				{
					heading: "Build confidently",
					items: [
						{
							label: "Playground",
							description:
								"Experiment with Leo in a hands-on Playground, exploring its capabilities for building private, zero-knowledge apps.",
							icon: "playground",
						},
						{
							label: "Workshop",
							description: "Hands-on learning resources for ZK programming",
							icon: "workshop",
						},
						{
							label: "Developer Docs",
							description:
								"Access detailed guides and resources to master Aleo's tools, from getting started with Leo to deploying ZK dApps.",
							icon: "documentation",
						},
					],
				},
				{
					heading: "Ship seamlessly",
					items: [
						{
							label: "SDK",
							description:
								"Our SDK simplifies building on Aleo, providing developers with the tools needed to create privacy-focused blockchain apps.",
							href: "https://www.provable.tools/",
							icon: "sdk",
						},
						{
							label: "Wallet Adapter",
							description: "Connect applications to Aleo wallets seamlessly",
							icon: "wallet_adapter",
						},
						{
							label: "ARCs",
							description:
								"Access ARCs\u2014standards and guidelines for creating consistent, interoperable zero-knowledge applications across Aleo.",
							icon: "arcs",
						},
					],
				},
				{
					heading: "Run it all",
					items: [
						{
							label: "snarkOS",
							description:
								"snarkOS powers Aleo's private blockchain, offering the infrastructure to run scalable, ZK applications seamlessly.",
							icon: "snark_os",
						},
						{
							label: "snarkVM",
							description:
								"snarkVM executes zero-knowledge proofs, enabling private computation and efficient, secure dApp functionality on Aleo.",
							icon: "snark_vm",
						},
					],
				},
			],
		},
		{
			_type: "iconRow",
			icons: [
				{
					heading: "Privacy without compromise",
					blurb:
						"Technology that delivers security and scalability by design, not as an afterthought.",
					icon: "/icons/privacy.svg",
				},
				{
					heading: "Tools for every layer",
					blurb:
						"A unified suite spanning developer infrastructure to everyday applications.",
					icon: "/icons/tools.svg",
				},
				{
					heading: "Control where it belongs",
					blurb:
						"Technology that puts control of assets, identity, and privacy where they belong: with users.",
					icon: "/icons/controls.svg",
				},
			],
		},
		{
			_type: "pullquote",
			heading:
				"Unlock the potential of zero-knowledge technology. Provable equips developers to build secure, private applications on Aleo.",
			upperEyebrow: "Complete Zk Toolkit",
			lowerEyebrow: "Private by default",
		},
		{
			_type: "aboutTable",
			sections: [
				{
					_type: "textWithImage",
					subhead: "About Us",
					heading:
						"At Provable, our mission is to redefine trust and privacy in the digital world.",
					blurb:
						"Simplifying zero-knowledge technology so developers can build applications that prioritize security, user control, and scalability.",
					cta: {
						label: "Join Us",
						variant: "dark",
					},
					image: "/images/about/about_illo.svg",
				},
				{
					_type: "textWithImage",
					subhead: "Our Mission",
					heading:
						"We believe privacy isn't just a feature—it's a fundamental right",
					blurb:
						"By making zero-knowledge technology accessible to developers, we're helping shape a future where control over personal data stays with its rightful owners.",
					cta: {
						label: "Join Us",
						variant: "dark",
					},
					secondaryText: "We're hiring",
					image: "/images/about/mission_illo.svg",
				},
				{
					_type: "logoRow",
					subhead: "Our partners",
					logos: [
						{
							name: "Aleo",
							src: "aleo.svg",
							height: 44,
						},
						{
							name: "coinbase",
							src: "coinbase.svg",
						},
						{
							name: "Forte",
							src: "forte.svg",
							height: 38,
						},
						{
							name: "Google Cloud",
							src: "google-cloud.svg",
						},
					],
				},
				{
					_type: "logoRow",
					subhead: "Backed by the best",
					logos: [
						{
							name: "a16z crypto",
							src: "a16z.svg",
						},
						{
							name: "Softbank",
							src: "softbank.svg",
						},
						{
							name: "Kora",
							src: "kora.svg",
						},
						{
							name: "Coinbase Ventures",
							src: "coinbase-ventures.svg",
						},
						{
							name: "Etheral Ventures",
							src: "ethereal.svg",
							height: 36,
						},
						{
							name: "Galaxy",
							src: "galaxy.svg",
							height: 34,
						},
						{
							name: "placeholder",
							src: "placeholder.svg",
						},
						{
							name: "Samsung Next",
							src: "samsung-next.svg",
							height: 42,
						},
						{
							name: "Variant",
							src: "variant.svg",
							height: 34,
						},
						{
							name: "Tiger Global",
							src: "tiger.svg",
						},
					],
				},
			],
		},
		{
			_type: "contentGrid",
			sections: [
				{
					_type: "articlesGrid",
					heading: "Read the latest\nfrom Provable",
					cta: {
						label: "Read more",
						href: "",
					},
					articles: [],
				},
				{
					_type: "twoUp",
					heading: "Join the community",
					cards: [
						{
							heading: "Follow us on X",
							icon: "x",
							backgroundImage: "/images/community/x_backer.svg",
							href: "",
							subtext: "@ProvableHQ",
						},
						{
							heading: "Join our Discord",
							icon: "discord",
							backgroundImage: "/images/community/discord_backer.svg",
							href: "",
							subtext: "450K+ members",
						},
					],
				},
			],
		},
	],
};
