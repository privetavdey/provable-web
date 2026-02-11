"use client";

import useRaf from "@/lib/hooks/useRaf";
import useResize from "@/lib/hooks/useResize";
import { useScreenStore } from "@/stores/screenStore";
import { setCssVariable } from "@/utils/css";
import { ReactLenis, useLenis, type LenisRef } from "lenis/react";
import { useEffect, useRef } from "react";

interface ScrollProps {
	children: React.ReactNode;
}

export default function Scroll({ children }: ScrollProps) {
	const lenisRef = useRef<LenisRef>(null);
	const lenis = useLenis();

	const { setSize: _setSize } = useScreenStore();

	const updateScrollbar = () => {
		const delta = window.innerWidth - document.body.clientWidth;
		setCssVariable("--scrollbar", `${delta}px`);
	};

	useResize(() => {
		updateScrollbar();
	});
	useEffect(updateScrollbar, []);

	useRaf(lenis?.raf || (() => {}));

	return (
		<ReactLenis root options={{ autoRaf: false }} ref={lenisRef}>
			{children}
		</ReactLenis>
	);
}
