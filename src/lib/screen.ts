export const screen = {
	width: 0,
	height: 0,
};

export const resizeScreen = () => {
	if (typeof window === "undefined") return;
	screen.width = window.innerWidth;
	screen.height = window.innerHeight;
};
