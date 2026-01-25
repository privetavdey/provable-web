import Tempus from "tempus";

interface UseRafOptions {
	priority?: number;
  fps?: number;
}

export default function useRaf(
	callback: (time: number, deltaTime: number) => void,
	options: UseRafOptions = { priority: 0 },
) {
	const unsubscribe = Tempus.add(callback, options);

	return () => {
		unsubscribe?.();
	};
}
