// lerp
export function lerp(v0: number, v1: number, t: number) {
	return v0 * (1 - t) + v1 * t;
}

// map
export function map(
	value: number,
	low1: number,
	high1: number,
	low2: number,
	high2: number,
) {
	return low2 + ((high2 - low2) * (value - low1)) / (high1 - low1);
}

// clamp
export function clamp(min: number, max: number, num: number) {
	return Math.min(Math.max(num, min), max);
}

// mod
export function mod(value: number, x: number) {
	return ((value % x) + x) % x;
}

export function symmetricMod(value: number, x: number) {
	const modded = mod(value, 2 * x);
	return modded >= x ? modded - 2 * x : modded;
}

/** ------------ Angles **/
export function radToDeg(r: number) {
	return (r * 180) / Math.PI;
}

export function degToRad(d: number) {
	return (d * Math.PI) / 180;
}

/** ------------ Bitwise **/
export function isPowerOfTwo(n: number) {
	return !!n && (n & (n - 1)) === 0;
}

export const debounce = (
	callback: (...args: unknown[]) => void,
	timeout = 250,
) => {
	let timer: ReturnType<typeof setTimeout> | undefined;

	return (...args: unknown[]) => {
		clearTimeout(timer);
		timer = setTimeout(() => {
			callback(...args);
		}, timeout);
	};
};
