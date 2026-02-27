type Subscriber = {
	callback: (data: unknown) => void;
	priority: number;
	id: symbol;
};

export class Subscribable {
	static subscribers: ((instance: Subscribable) => void)[] = [];

	static subscribe(cb: (instance: Subscribable) => void) {
		Subscribable.subscribers.push(cb);
	}

	subscribers: Subscriber[] = [];

	add(callback: (data: unknown) => void, priority = 0, id = Symbol()) {
		const index = this.subscribers.findIndex((sub) => sub.priority > priority);
		if (index === -1) {
			this.subscribers.push({ callback, priority, id });
		} else {
			this.subscribers.splice(index, 0, { callback, priority, id });
		}

		return () => this.remove(id);
	}

	remove(id: symbol) {
		this.subscribers = this.subscribers.filter((sub) => sub.id !== id);
	}

	notify(data: unknown) {
		this.subscribers.forEach((sub) => {
			sub.callback(data);
		});
	}
}
