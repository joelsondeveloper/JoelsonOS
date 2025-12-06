const bootMessages = [
  "JoelsonOS v1.0 initializing...",
  "Loading kernel modules... [OK]",
  "Mounting file systems... [OK]",
  "Starting network services... [OK]",
  "Initializing graphics subsystem... [OK]",
  "Loading user interface... [OK]",
  "Checking system integrity... [OK]",
  "Ready.",
];

async function boot() {
  const cursorLine = document.getElementById("cursor-line");
  const bootScreen = document.getElementById("boot-screen");
  const desktopScreen = document.getElementById("desktop-screen");

  for (let i = 0; i < bootMessages.length; i++) {
    const message = bootMessages[i];
    const p = document.createElement("p");
    p.innerText = message;
    cursorLine.before(p);
    const interval = Math.floor(Math.random() * 600) + 200;
    await sleep(interval);
  }

  bootScreen.classList.add("hidden");
  desktopScreen.classList.remove("hidden");
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export default boot;
