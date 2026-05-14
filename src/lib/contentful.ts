const SPACE_ID = process.env.CONTENTFUL_SPACE_ID;
const ACCESS_TOKEN = process.env.CONTENTFUL_ACCESS_TOKEN;

export function isContentfulConfigured() {
	return Boolean(SPACE_ID && ACCESS_TOKEN);
}

export async function contentfulFetch<T>(
	path: string,
	params?: Record<string, string>,
): Promise<T> {
	if (!isContentfulConfigured()) {
		throw new Error("Contentful is not configured");
	}

	const baseUrl = `https://cdn.contentful.com/spaces/${SPACE_ID}/environments/master`;
	const url = new URL(`${baseUrl}${path}`);
	url.searchParams.set("access_token", ACCESS_TOKEN ?? "");
	if (params) {
		for (const [key, value] of Object.entries(params)) {
			url.searchParams.set(key, value);
		}
	}

	const res = await fetch(url.toString(), { next: { revalidate: 60 } });
	if (!res.ok) {
		throw new Error(`Contentful fetch failed: ${res.status}`);
	}
	return res.json();
}
