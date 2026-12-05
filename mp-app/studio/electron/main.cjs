// MP Studio — Electron main process (artifact — اجرا در محیط دسکتاپ)
const { app, BrowserWindow, session } = require("electron");
const path = require("path");
const { applyCsp } = require("./csp.cjs");

function createWindow() {
  const win = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 1100,
    minHeight: 700,
    backgroundColor: "#0B0F14",
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, "preload.cjs"),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  const devUrl = process.env.VITE_DEV_SERVER_URL;
  if (devUrl) {
    win.loadURL(devUrl);
  } else {
    win.loadFile(path.join(__dirname, "../dist/index.html"));
  }
}

app.whenReady().then(() => {
  // CSP باید قبل از اولین بارگذاری صفحه ست شود، وگرنه اولین سند بدون هدر
  // اجرا می‌شود. سیاست در `csp.cjs` است تا nginx و Electron یک رشته داشته باشند.
  applyCsp(session.defaultSession, { devUrl: process.env.VITE_DEV_SERVER_URL });
  createWindow();
});
app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
