"use client";

import useResize from "@/lib/hooks/useResize";
import { useScreenStore } from "@/stores/screenStore";
import { setCssVariable } from "@/utils/css";
import { useEffect } from "react";

interface ScrollProps {
	children: React.ReactNode;
}

export default function Scroll({ children }: ScrollProps) {
	const { setSize: _setSize } = useScreenStore();

	const updateScrollbar = () => {
		const delta = window.innerWidth - document.body.clientWidth;
		setCssVariable("--scrollbar", `${delta}px`);
	};

	useResize(() => {
		updateScrollbar();
	});
	useEffect(updateScrollbar, []);

	return <>{children}</>;
}
