import { Subscribable } from "./subscribable";
import { screen, resizeScreen } from "./screen";

export class _Resizer extends Subscribable {
	subscribers: {
		callback: (data: unknown) => void;
		priority: number;
		id: symbol;
	}[] = [];
	isMobile = typeof window !== "undefined" && screen.width < 768;
	observer?: ResizeObserver;

	constructor() {
		super();
		if (typeof window !== "undefined") {
			this.observer = new ResizeObserver((entry) => this.onResize(entry));
			this.observer.observe(document.body);
		}
	}

	onResize(entry: ResizeObserverEntry[]) {
		this.isMobile = screen.width < 768;
		this.notify(entry[0].contentRect);
		resizeScreen();
	}

	dispose() {
		this.observer?.disconnect();
	}
}

export const Resizer = new _Resizer();
