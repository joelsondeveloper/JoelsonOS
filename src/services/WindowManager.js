import eventBus from "../core/eventBus.js";
import Service from "../core/service.js";

class WindowManager extends Service {
  constructor() {
    super("WindowManager", "NORMAL", true);
    this.windows = new Map();
    this.zIndexCounter = 100;
  }

  onStart() {
    eventBus.on("OPEN_WINDOW", (payload) =>
      this.openWindow(payload.appId, payload.title, payload.content)
    );
  }

  openWindow(appId, title, content) {
    if (this.windows.has(appId)) {
      console.log(`Window ${appId} already open`);
      return;
    }
    let isDragging = false;
    let offsetX = 0,
      offsetY = 0;
    const desktopScreen = document.getElementById("desktop-screen");
    const div = document.createElement("div");
    div.style.zIndex = ++this.zIndexCounter;
    div.style.position = "absolute";
    div.style.top = "50px";
    div.style.left = "50px";
    div.classList.add("window");
    div.innerHTML = `
            <div>
                <div id="window-${appId}" class="title-bar">
                    <div class="title-bar-text">${title}</div>
                    <div class="title-bar-controls">
                        <div class="control-btn minimize window-control">
                            <i data-lucide="minus"></i>
                        </div>
                        <div class="control-btn maximize window-control">
                            <i data-lucide="maximize"></i>
                        </div>
                        <div id = "close-${appId}" class="control-btn close window-control">
                            <i data-lucide="x"></i>
                        </div>
                    </div>
                </div>
                <div class="window-body">
                    ${content}
                </div>
            </div>
        `;
    desktopScreen.appendChild(div);
    const closeButton = document.getElementById(`close-${appId}`);
    const titleBar = document.getElementById(`window-${appId}`);
    const onMouseMove = (e) => {
      if (!isDragging) return;
      div.style.left = `${e.clientX - offsetX}px`;
      div.style.top = `${e.clientY - offsetY}px`;
    };
    const onMouseUp = () => {
      isDragging = false;
    };
    titleBar.addEventListener("mousedown", (e) => {
      isDragging = true;
      offsetX = e.clientX - div.offsetLeft;
      offsetY = e.clientY - div.offsetTop;
      div.style.zIndex = ++this.zIndexCounter;
    });
    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseup", onMouseUp);
    if (window.lucide) window.lucide.createIcons();
    closeButton.addEventListener("click", (e) => {
      e.stopPropagation();

      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseup", onMouseUp);
      this.closeWindow(appId, div);
    });
    this.windows.set(appId, div);
  }

  closeWindow(appId, div) {
    this.windows.delete(appId);
    div.remove();
  }
}

export default WindowManager;
