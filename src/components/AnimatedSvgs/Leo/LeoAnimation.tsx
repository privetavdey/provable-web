import { useScreenStore } from "@/stores/screenStore";

export default function LeoAnimation() {
	const { device } = useScreenStore();

	const props = {
		type: "image/svg+xml",
		className:
			"!pointer-events-none relative z-1 !select-none [&_*]:!pointer-events-none [&_*]:!select-none",
		title: "Leo",
	};

	return (
		<div>
			<div className="absolute inset-0 z-2 !pointer-events-auto" />
			{/* {device === "desktop" && (
				<object
					data-lenis-prevent
					data="/images/leo/leo_desktop.svg"
					{...props}
				/>
			)}
			{device === "tablet" && (
				<object
					data-lenis-prevent
					data="/images/leo/leo_tablet.svg"
					{...props}
				/>
			)}
			{device === "mobile" && (
				<object
					data-lenis-prevent
					{...props}
					data="/images/leo/leo_mobile.svg"
				/>
			)} */}
		</div>
	);
}
