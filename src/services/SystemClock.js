import Service from "../core/service.js";

class SystemClock extends Service {

    constructor() {
        super('SystemClock', 'VERY_HIGH', true);
    }

    onUpdate(tick) {
        if (tick % 60 === 0) {
            document.getElementById('os-clock-display').innerText = new Date().toLocaleTimeString("en-US", {
                hour: "numeric",
                minute: "numeric",
                hour12: true
            });
        }
    }
}

export default SystemClock;