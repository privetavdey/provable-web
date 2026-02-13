import type { JSX } from "react";
import { type BundledLanguage, bundledLanguages, codeToHtml } from "shiki";
import { CodeBlock } from "@/components/CodeBlock";

interface RichTextNode {
	nodeType: string;
	value?: string;
	content?: RichTextNode[];
	marks?: { type: string }[];
	data?: { uri?: string };
}

const LANG_ALIASES: Record<string, BundledLanguage> = {
	js: "javascript",
	ts: "typescript",
	tsx: "tsx",
	jsx: "jsx",
	py: "python",
	rb: "ruby",
	sh: "bash",
	shell: "bash",
	yml: "yaml",
	md: "markdown",
	sol: "solidity",
	rs: "rust",
	go: "go",
	json: "json",
	html: "html",
	css: "css",
	sql: "sql",
	graphql: "graphql",
	toml: "toml",
	dockerfile: "dockerfile",
};

function guessLanguage(code: string): BundledLanguage {
	const s = code.slice(0, 1500);

	if (/pragma\s+solidity|contract\s+\w+|mapping\s*\(/.test(s))
		return "solidity";
	if (/^\s*\{[\s\S]*"[^"]+"\s*:/.test(s)) return "json";
	if (/<\/?(?:html|div|span|head|body|section|p)\b/.test(s)) return "html";
	if (/^\s*(?:SELECT|INSERT|CREATE|ALTER|DROP)\b/im.test(s)) return "sql";
	if (/\b(?:fn|let\s+mut|impl|pub\s+fn|use\s+\w+::)\b/.test(s)) return "rust";
	if (/\bfunc\s+\w+|package\s+\w+|import\s+"/.test(s)) return "go";
	if (/\bdef\s+\w+|import\s+\w+|from\s+\w+\s+import|print\s*\(/.test(s))
		return "python";
	if (/^#!\/.*(?:bash|sh)|^\$\s|\becho\s|\bgrep\s/m.test(s)) return "bash";
	if (/\b(?:const|let|var|function|import|export|=>|async|await)\b/.test(s))
		return "typescript";

	return "typescript";
}

function detectLanguage(code: string): { lang: BundledLanguage; code: string } {
	const firstNewline = code.indexOf("\n");
	if (firstNewline === -1) return { lang: guessLanguage(code), code };

	const firstLine = code.slice(0, firstNewline).trim().toLowerCase();

	// Check if first line is a bare language identifier
	if (/^[a-z\d.+-]+$/.test(firstLine)) {
		const alias = LANG_ALIASES[firstLine];
		if (alias) {
			return { lang: alias, code: code.slice(firstNewline + 1) };
		}
		if (firstLine in bundledLanguages) {
			return {
				lang: firstLine as BundledLanguage,
				code: code.slice(firstNewline + 1),
			};
		}
	}

	return { lang: guessLanguage(code), code };
}

function renderMarks(text: string, marks: { type: string }[]): JSX.Element {
	let el: JSX.Element = <>{text}</>;
	for (const mark of marks) {
		if (mark.type === "bold") el = <strong>{el}</strong>;
		if (mark.type === "italic") el = <em>{el}</em>;
		if (mark.type === "underline") el = <u>{el}</u>;
		if (mark.type === "code") el = <code>{el}</code>;
	}
	return el;
}

function isCodeBlock(node: RichTextNode): boolean {
	if (node.nodeType !== "paragraph" || !node.content?.length) return false;
	return node.content.every(
		(child) =>
			child.nodeType === "text" && child.marks?.some((m) => m.type === "code"),
	);
}

function extractCodeText(node: RichTextNode): string {
	return node.content?.map((child) => child.value ?? "").join("") ?? "";
}

async function highlightCode(
	raw: string,
): Promise<{ html: string; code: string }> {
	const { lang, code } = detectLanguage(raw);
	const html = await codeToHtml(code, {
		lang,
		theme: "github-light",
	});
	return { html, code };
}

async function renderNode(
	node: RichTextNode,
	index: number,
): Promise<JSX.Element | null> {
	switch (node.nodeType) {
		case "document":
			return (
				<>
					{
						await Promise.all(
							node.content?.map((child, i) => renderNode(child, i)) ?? [],
						)
					}
				</>
			);

		case "paragraph": {
			if (isCodeBlock(node)) {
				const raw = extractCodeText(node);
				const { html, code } = await highlightCode(raw);
				return <CodeBlock key={index} code={code} highlightedHtml={html} />;
			}
			return (
				<p key={index}>
					{
						await Promise.all(
							node.content?.map((c, i) => renderNode(c, i)) ?? [],
						)
					}
				</p>
			);
		}

		case "heading-1":
			return (
				<h1 key={index}>
					{
						await Promise.all(
							node.content?.map((c, i) => renderNode(c, i)) ?? [],
						)
					}
				</h1>
			);

		case "heading-2":
			return (
				<h2 key={index}>
					{
						await Promise.all(
							node.content?.map((c, i) => renderNode(c, i)) ?? [],
						)
					}
				</h2>
			);

		case "heading-3":
			return (
				<h3 key={index}>
					{
						await Promise.all(
							node.content?.map((c, i) => renderNode(c, i)) ?? [],
						)
					}
				</h3>
			);

		case "unordered-list":
			return (
				<ul key={index}>
					{
						await Promise.all(
							node.content?.map((c, i) => renderNode(c, i)) ?? [],
						)
					}
				</ul>
			);

		case "ordered-list":
			return (
				<ol key={index}>
					{
						await Promise.all(
							node.content?.map((c, i) => renderNode(c, i)) ?? [],
						)
					}
				</ol>
			);

		case "list-item":
			return (
				<li key={index}>
					{
						await Promise.all(
							node.content?.map((c, i) => renderNode(c, i)) ?? [],
						)
					}
				</li>
			);

		case "hr":
			return <hr key={index} />;

		case "hyperlink":
			return (
				<a
					key={index}
					href={node.data?.uri}
					target="_blank"
					rel="noopener noreferrer"
				>
					{
						await Promise.all(
							node.content?.map((c, i) => renderNode(c, i)) ?? [],
						)
					}
				</a>
			);

		case "text":
			if (!node.value) return null;
			if (node.marks && node.marks.length > 0) {
				return <span key={index}>{renderMarks(node.value, node.marks)}</span>;
			}
			return <span key={index}>{node.value}</span>;

		default:
			return null;
	}
}

export async function RichText({ content }: { content: RichTextNode }) {
	if (!content) return null;
	return renderNode(content, 0);
}
