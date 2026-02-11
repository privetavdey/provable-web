import ContentPage from "@/components/ContentPage";
import { getDocumentBySlug } from "@/utils/cms";
import { notFound } from "next/navigation";

export default async function Page({ params }: { params: { slug: string[] } }) {
	const { slug } = await params;
	const mergedSlug = slug.join("/");

	const data = getDocumentBySlug(mergedSlug);

	if (!data) {
		return notFound();
	}

	return (
		<ContentPage
			slices={
				(data.slices ?? []) as { _type: string; [key: string]: unknown }[]
			}
		/>
	);
}
