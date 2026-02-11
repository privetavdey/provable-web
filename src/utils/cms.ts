import data from "@/lib/data";

const defaultResponse = {
	slices: [],
};

type Page = { _type: string; slug?: string; slices?: unknown[] };

export const getDocumentByType = (type: string) => {
	const document = (data.slices as Page[]).find((page) => page._type === type);
	return document || defaultResponse;
};

export const getDocumentBySlug = (slug: string) => {
	const document = (data.slices as Page[]).find((page) => page.slug === slug);
	return document || defaultResponse;
};
