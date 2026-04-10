"use client";

import { useState } from "react";

export function CodeBlock({
	code,
	highlightedHtml,
}: {
	code: string;
	highlightedHtml: string;
}) {
	const [copied, setCopied] = useState(false);

	function handleCopy() {
		navigator.clipboard.writeText(code);
		setCopied(true);
		setTimeout(() => setCopied(false), 2000);
	}

	return (
		<div className="code-block">
			<button
				type="button"
				onClick={handleCopy}
				className="code-block-copy"
				aria-label="Copy code"
			>
				{copied ? (
					<svg
						aria-hidden="true"
						width="16"
						height="16"
						viewBox="0 0 16 16"
						fill="none"
						xmlns="http://www.w3.org/2000/svg"
					>
						<path
							d="M13.5 4.5L6.5 11.5L2.5 7.5"
							stroke="currentColor"
							strokeWidth="1.5"
							strokeLinecap="round"
							strokeLinejoin="round"
						/>
					</svg>
				) : (
					<svg
						aria-hidden="true"
						width="16"
						height="16"
						viewBox="0 0 16 16"
						fill="none"
						xmlns="http://www.w3.org/2000/svg"
					>
						<rect
							x="5.5"
							y="5.5"
							width="8"
							height="8"
							rx="1.5"
							stroke="currentColor"
							strokeWidth="1.5"
						/>
						<path
							d="M10.5 5.5V3.5C10.5 2.67157 9.82843 2 9 2H3.5C2.67157 2 2 2.67157 2 3.5V9C2 9.82843 2.67157 10.5 3.5 10.5H5.5"
							stroke="currentColor"
							strokeWidth="1.5"
						/>
					</svg>
				)}
			</button>
			{/* biome-ignore lint/security/noDangerouslySetInnerHtml: server-generated syntax-highlighted HTML */}
			<div dangerouslySetInnerHTML={{ __html: highlightedHtml }} />
		</div>
	);
}
