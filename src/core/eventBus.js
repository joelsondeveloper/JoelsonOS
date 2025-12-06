class eventBus {
    constructor() {
        this.listeners = new Map();
    }

    on(event, callback) {
        if (!this.listeners.has(event)) {
            this.listeners.set(event, []);
        }
        this.listeners.get(event).push(callback);
    }

    off(event, callback) {
        if (this.listeners.has(event)) {
            const callbacks = this.listeners.get(event);
            const newCallbacks = callbacks.filter(cb => cb !== callback);
            this.listeners.set(event, newCallbacks);
        }
    }

    emit(event, payload) {
        if (this.listeners.has(event)) {
            this.listeners.get(event).forEach(callback => {
                try {
                    callback(payload);
                } catch (error) {
                    console.error("Event error", error);
                    return;
                }
            });
            console.log(`Event ${event} emitted`);
        }
    }
}

export default new eventBus();