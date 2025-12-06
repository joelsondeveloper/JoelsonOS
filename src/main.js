import kernel from "./core/kernel.js";
import serviceManager from "./core/serviceManager.js";
import boot from "./boot/boot.js";
import Service from "./core/service.js";
import SystemClock from "./services/SystemClock.js";
import DesktopService from "./services/DesktopService.js";
import WindowManager from "./services/WindowManager.js";
import eventBus from "./core/eventBus.js";

const TestService = class extends Service {
    constructor() {
        super("TestService", "NORMAL", true);
    }
    onInit() {
        console.log("TestService initialized");
    }
    onUpdate(tick) {
        if (tick % 60 === 0) console.log(`TestService tick ${tick}`);
    }
}

serviceManager.register(new TestService());
serviceManager.register(new SystemClock());
serviceManager.register(new DesktopService());
serviceManager.register(new WindowManager());
boot();
kernel.boot();