import data from "@/lib/data";

const defaultResponse = {
	slices: [],
};

export const getDocumentByType = (type: string) => {
	const document = data.pages.find((page) => page._type === type);
	return document || defaultResponse;
};

export const getDocumentBySlug = (slug: string) => {
	const document = data.pages.find((page) => page.slug === slug);
	return document || defaultResponse;
};
