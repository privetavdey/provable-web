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
						href: "",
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
						label: "Shield App",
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
			href: "",
		},
		panels: [
			{
				label: "Developers",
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
								icon: "playground",
							},
							{
								label: "Workshop",
								description: "Hands-on learning resources for ZK programming",
								icon: "workshop",
							},
							{
								label: "Documentation",
								description: "Comprehensive guides for Leo developers",
								icon: "documentation",
							},
						],
					},
					{
						_type: "linkGrid",
						heading: "Ecosystem overview",
						size: "large",
						blurb: "Learn more about Provable’s tools for developers",
						links: [
							{
								label: "snarkOS",
								description:
									"The operating system powering Aleo's private blockchain",
								icon: "snark_os",
							},
							{
								label: "snarkVM",
								description:
									"Execute zero-knowledge proofs with efficiency and security",
								icon: "snark_vm",
							},
							{
								label: "SDK",
								description:
									"Complete toolkit for building ZK first apps on Aleo",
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
									"Standards ensuring consistent, interoperable applications",
								icon: "arcs",
							},
							{
								label: "Explorer",
								description:
									"Navigate and analyze activity on the Aleo blockchain",
								icon: "explorer",
							},
						],
					},
				],
			},
			{
				label: "Solutions",
				sections: [
					{
						_type: "linkGrid",
						heading: "Solutions overview",
						blurb: "Discover how Provable brings privacy to the world",
						links: [
							{
								label: "Identity",
								description: "Let people stay in control of their data",
							},
							{
								label: "Payments",
								description: "Secure, private and compliant crypto payments",
							},
						],
					},
					{
						_type: "productCard",
						heading: "Privacy first-hand",
						blurb:
							"The most private way to move stablecoins\u2014whether $100 or $100M",
						href: "/products/leo",
						background: "galileo/galileo_backer.jpg",
						image: "galileo_screenshot.png",
						productIcon: "galileo_logomark",
					},
				],
			},
			{
				label: "Updates",
				sections: [
					{
						_type: "linkGrid",
						featured: {
							href: "/blog/galileo-wallet-announcement",
							category: "Releases",
							thumbnail: "/images/nav_placeholder.jpg",
							title: "Announcing snarkOS v3.6.x",
						},
						links: [
							{
								label: "Blog",
								description: "Stay up to date with ecosystem news",
							},
							{
								label: "Articles",
							},
							{
								label: "Announcements",
							},
							{
								label: "Releases",
							},
						],
					},
					{
						_type: "communityCards",
						cards: [
							{
								href: "https://x.com/provablehq",
								logo: "x.svg",
								handle: "@ProvableHQ",
								heading: "Follow us on X",
								background: "",
							},
							{
								type: "discord",
								href: "https://discord.gg/aleo",
								logo: "discord.svg",
								heading: "Join our Discord",
								background: "",
							},
						],
					},
				],
			},
			{
				label: "Company",
				sections: [
					{
						_type: "linkGrid",
						heading: "About us",
						blurb: "Get to know the team, our mission and vision",
						href: "/this/thing",
						links: [
							{
								label: "Press kit",
							},
							{
								label: "Brand guidelines",
							},
							{
								label: "Get in touch",
							},
						],
					},
					{
						_type: "largeImageCard",
						subhead: "Privacy is the next frontier",
						heading: "Help us build the future of private technology",
						background: "/images/large_nav_card_bg.jpg",
						cta: {
							label: "Join our team",
							href: "",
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
			callout: {
				heading: "Shield App",
				blurb: "The most private way to move stablecoins\u2014whether $100 or $100M",
				href: "",
				icon: "/icons/echelon.svg",
			},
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
				"We equip developers to build secure, private applications on Aleo, redefining trust and empowering digital privacy",
			upperEyebrow: "Complete Zk Toolkit",
			lowerEyebrow: "Private by default",
		},
		{
			_type: "galileo",
			heading: "Shield App",
			subheading: "The most private way to move stablecoins\u2014whether $100 or $100M",
			button: {
				label: "Join waitlist",
				href: "",
			},
		},
		{
			_type: "aleo",
			subheading: "Navigate and analyze activity on the Aleo blockchain",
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
			chips: [
				"Plugins for IDE of your choice",
				"Open-source",
				"Seamless aleo integration",
				"Intuitive syntax",
			],
			lists: [
				{
					heading: "Build confidently",
					items: [
						{
							label: "Playground",
							description: "Interactive environment to write and test Leo code",
							icon: "playground",
						},
						{
							label: "Workshop",
							description: "Hands-on learning resources for ZK programming",
							icon: "workshop",
						},
						{
							label: "Documentation",
							description: "Comprehensive guides for Leo developers",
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
								"Complete toolkit for building ZK first apps on Aleo",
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
								"Standards ensuring consistent, interoperable applications",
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
								"The operating system powering Aleo's private blockchain",
							icon: "snark_os",
						},
						{
							label: "snarkVM",
							description:
								"Execute zero-knowledge proofs with efficiency and security",
							icon: "snark_vm",
						},
					],
				},
			],
		},
		{
			_type: "aboutTable",
			sections: [
				{
					_type: "textWithImage",
					subhead: "About provable",
					heading:
						"We're creating the infrastructure for a private-by-default digital world",
					blurb:
						"Our tools and applications enable developers to build secure, compliant solutions that protect user data without compromising on performance or usability.",
					cta: {
						label: "Our Story",
						variant: "outline",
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
						},
						{
							name: "coinbase",
							src: "coinbase.svg",
						},
						{
							name: "Forte",
							src: "forte.svg",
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
						},
						{
							name: "Galaxy",
							src: "galaxy.svg",
						},
						{
							name: "placeholder",
							src: "placeholder.svg",
						},
						{
							name: "Samsung Next",
							src: "samsung-next.svg",
						},
						{
							name: "Variant",
							src: "variant.svg",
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
				{
					_type: "articlesGrid",
					heading: "Read the latest from Provable",
					cta: {
						label: "Read more",
						href: "",
					},
					articles: Array.from({ length: 5 }, (_, _i) => ({
						heading: "Announcing snarkOS v3.6.x",
						category: "Releases",
						// thumbnail: "",
						byline:
							"The Provable team is happy to announce a new version of the snarkOS Aleo implementation. Aleo is a cryptocurrency enabling developers to build cryptographically secure dApps.",
					})),
				},
			],
		},
	],
};
