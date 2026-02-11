import { screen } from "../lib/screen";
import { lerp } from "../utils/math";

class Mouse {
	_x = 0;
	_y = 0;
	_lerpedX = 0;
	_lerpedY = 0;
	_prevX = 0;
	_prevY = 0;
	_velocityX = 0;
	_velocityY = 0;

	constructor() {
		if (typeof window !== "undefined") {
			this.addEvents();
		}
	}

	get coords() {
		return { x: this._lerpedX, y: this._lerpedY };
	}

	get normalizedCoords() {
		const x = (this._lerpedX / screen.width) * 2 - 1;
		const y = (this._lerpedY / screen.height) * 2 - 1;

		return { x, y };
	}

	get velocity() {
		return { x: this._velocityX, y: this._velocityY };
	}

	addEvents() {
		window.addEventListener("mousemove", (e) => {
			this._prevX = this._x;
			this._prevY = this._y;
			this._x = e.clientX;
			this._y = e.clientY;

			this._velocityX = this._x - this._prevX;
			this._velocityY = this._y - this._prevY;
		});
	}

	render() {
		this._lerpedX = lerp(this._lerpedX, this._x, 0.0535);
		this._lerpedY = lerp(this._lerpedY, this._y, 0.0535);
	}
}

export default new Mouse();
