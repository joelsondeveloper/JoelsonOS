export const states = {
    CREATED: 'CREATED',
    INITIALIZED: 'INITIALIZED',
    RUNNING: 'RUNNING',
    STOPPED: 'STOPPED',
    ERROR: 'ERROR'
};

class Service {
    constructor(name, priority, autostart) {
        this.name = name;
        this.priority = priority;
        this.autostart = autostart;
        this.state = states.CREATED;
    }

    init() {
        if (this.state === states.CREATED) {
            this.state = states.INITIALIZED;
            this.onInit();
            console.log(`Service ${this.name} initialized`);
        }
    }

    start() {
        if (this.state === states.INITIALIZED || this.state === states.STOPPED) {
            this.state = states.RUNNING;
            this.onStart();
            console.log(`Service ${this.name} started`);
        }
    }

    stop() {
        if (this.state === states.RUNNING) {
            this.state = states.STOPPED;
            this.onStop();
            console.log(`Service ${this.name} stopped`);
        }
    }

    update(tick) {
        if (this.state === states.RUNNING) {
            this.onUpdate(tick);
        }
    }

    onInit() {}
    onStart() {}
    onStop() {}
    onUpdate(tick) {}
}

export default Service;