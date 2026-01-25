import { Subscribable } from "./subscribable";
import { screen, resizeScreen } from "./screen";

export class _Resizer extends Subscribable {
  subscribers = [];
  isMobile = typeof window !== "undefined" && screen.width < 768;

  constructor() {
    super();
    if (typeof window !== "undefined") {
      this.observer = new ResizeObserver((entry) => this.onResize(entry));
      this.observer.observe(document.body);
    }
  }

  onResize(entry) {
    this.isMobile = screen.width < 768;
    this.notify(entry[0].contentRect);
    resizeScreen();
  }

  dispose() {
    this.observer.disconnect();
  }
}

export const Resizer = new _Resizer();
