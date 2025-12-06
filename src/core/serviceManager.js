
import Service from "./service.js";

export const PRIORITY_LEVELS = {
    CRITICAL: 4,
    VERY_HIGH: 3,
    HIGH: 2,
    NORMAL: 1,
    LOW: 0
}

class ServiceManager {
    constructor() {
        this.services = new Map();
        this.cache = [];
        this.needSort = false;
    }

    register(service) {
        if (!(service instanceof Service)) {
            throw new Error('Service must be an instance of Service');
        }
        if (!service.name) {
            throw new Error('Service must have a name');
        }
        this.services.set(service.name, service);
        this.needSort = true;
    }

    updateAll(tick) {
        if (this.needSort) {
            this.cache = Array.from(this.services.values()).sort((a, b) => PRIORITY_LEVELS[b.priority] - PRIORITY_LEVELS[a.priority]);
            this.needSort = false;
        }
        this.cache.forEach(service => service.update(tick));
    }

    initializeAll() {
        this.services.forEach(service => service.init());
    }

    startAll() {
        for (let service of this.services.values()) {
            if (service.autostart) {
                service.start();
            }
        }
    }

    getService(name) {
        return this.services.get(name);
    }
}

export default new ServiceManager();