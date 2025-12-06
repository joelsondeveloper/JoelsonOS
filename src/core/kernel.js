import ServiceManager from "./serviceManager.js";
import eventBus from "./eventBus.js";

class Kernel {
  constructor() {
    this.tickCount = 0;
    this.running = false;
  }

  boot() {
    console.log("Kernel booted");
    ServiceManager.initializeAll();
    ServiceManager.startAll();
    this.running = true;
    eventBus.on("SYSTEM_SHUTDOWN_REQUEST", () => {
      this.shutdown();
    });
    this.loop();
  }

  loop() {
    if (!this.running) return;
    this.tickCount++;
    try {
      ServiceManager.updateAll(this.tickCount);
    } catch (error) {
      console.error("Kernel error", error);
    }
    requestAnimationFrame(() => this.loop());
  }

  shutdown() {
    console.log("Kernel shutdown");
    this.running = false;
    document.getElementById("desktop-screen").classList.add("hidden");
    document.getElementById("shutdown-screen").classList.remove("hidden");
  }
}

export default new Kernel();
