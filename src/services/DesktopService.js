import Service from "../core/service.js";
import eventBus from "../core/eventBus.js";
import { APPS } from "../config/Apps.js";

class DesktopService extends Service {
  constructor() {
    super("DesktopService", "VERY_HIGH", true);
    this.menuOpen = false;
  }

  onStart() {
    this.startBtn = document.getElementById("start-button");
    this.startMenu = document.getElementById("start-menu");
    this.shutdownBtn = document.getElementById("btn-shutdown");
    this.renderProgramsList();

    if (!this.startBtn || !this.startMenu || !this.shutdownBtn) {
      console.error(
        "DesktopService: start button, start menu or shutdown button not found"
      );
      return;
    }

    this.shutdownBtn.addEventListener("click", (e) => {
      this.closeMenu();
      eventBus.emit("SYSTEM_SHUTDOWN_REQUEST");
    });

    this.startBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      this.toggleMenu();
    });

    document.addEventListener("click", (e) => {
      if (this.menuOpen && !this.startMenu.contains(e.target)) {
        this.closeMenu();
      }
    });

    console.log("DesktopService started");
  }

  renderProgramsList() {
    const startMenuProgramsList = document.getElementById(
      "start-menu-programs-list"
    );

    if (!startMenuProgramsList) {
      console.error("DesktopService: start menu programs list not found");
      return;
    }

    startMenuProgramsList.innerHTML = "";

    Object.values(APPS).forEach((app) => {
      const li = document.createElement("li");
      li.classList.add("menu-item");
      li.innerHTML = `<img src="${app.icon}" alt="${app.title}" class="icon" /> <span>${app.title}</span>`;
      li.addEventListener("click", () => {
        this.closeMenu();
        eventBus.emit("OPEN_WINDOW", app);
      });
      startMenuProgramsList.appendChild(li);
    });

    if (window.lucide) window.lucide.createIcons();
  }

  toggleMenu() {
    if (this.menuOpen) {
      this.closeMenu();
    } else {
      this.openMenu();
    }
  }

  openMenu() {
    this.menuOpen = true;
    this.startMenu.classList.remove("hidden");
    eventBus.emit("DESKTOP_MENU_OPEN");
  }

  closeMenu() {
    this.menuOpen = false;
    this.startMenu.classList.add("hidden");
    eventBus.emit("DESKTOP_MENU_CLOSE");
  }
}

export default DesktopService;
