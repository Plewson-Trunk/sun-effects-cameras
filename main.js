const { app, BrowserWindow, ipcMain, screen } = require("electron");
const remoteMain = require("@electron/remote/main");
const { spawn, execSync } = require("child_process");

const path = require("path");
const isDev = app.commandLine.getSwitchValue("env") === "dev";

const highlightJson = require(
  isDev ? "./hilight.json" : path.join(__dirname, "../../hilight.json")
);
// const presentationJson = require(
//   isDev ? './content/presentation.json' : path.join(__dirname, './content/presentation.json')
// );

remoteMain.initialize();

console.log("isDev value is: ", isDev);

function createWindowExternalDisplays() {
  const primaryScreenId = screen.getPrimaryDisplay().id;
  let displays = screen.getAllDisplays();
  displays.forEach((display, idx) => {
    let singleWin = new BrowserWindow({
      width: 640,
      height: 420,
      fullscreen: true,
      autoHideMenuBar: true,
      show: !(app.commandLine.getSwitchValue("hide-window") === "true"),
      webPreferences: {
        nodeIntegration: true,
        enableRemoteModule: true,
        contextIsolation: true,
        nodeIntegrationInWorker: true,
        nodeIntegrationInSubFrames: true,
        additionalArguments: [`--isDev=${isDev}`],
        webSecurity: false,
        preload: path.join(__dirname, "preload.js"),
      },
      x: display.bounds.x + 50,
      y: display.bounds.y + 50,
    });
    if (isDev) {
      singleWin.webContents.openDevTools();
    }
    singleWin.loadURL(
      isDev
        ? "http://localhost:3000"
        : `file://${path.join(__dirname, ".\\..\\build\\index.html#")}`
    );
    remoteMain.enable(singleWin.webContents);
  });
}

function createPrimaryWindow() {
  const win = new BrowserWindow({
    width: 1080,
    height: 1920,
    fullscreen: true,
    autoHideMenuBar: true,
    // alwaysOnTop: true,
    show: !(app.commandLine.getSwitchValue("hide-window") === "true"),
    webPreferences: {
      nodeIntegration: true,
      enableRemoteModule: true,
      contextIsolation: true,
      nodeIntegrationInWorker: true,
      nodeIntegrationInSubFrames: true,
      additionalArguments: [`--isDev=${isDev}`],
      webSecurity: false,
      preload: path.join(__dirname, "preload.js"),
    },
  });

  if (isDev) win.webContents.openDevTools();

  win.loadURL(
    isDev
      ? "http://localhost:3000"
      : `file://${path.join(__dirname, "./build/index.html#")}`
  );

  remoteMain.enable(win.webContents);
}

let pyProc = null;

const createPythonProcess = () => {
  const PY_DIST_FOLDER = "backend"; // Name of folder where exe is
  const PY_EXE = "webrtc_server.exe";
  const RUN_PARAMS = ["-r", "-o -4.5"];
  const script = path.join(__dirname, PY_DIST_FOLDER, PY_EXE);

  console.log("Starting server...", script);
  pyProc = spawn(script, RUN_PARAMS, {
    detached: true,
  });

  pyProc.unref();

  // pyProc.stdout.on("data", (data) => {
  //   // Check for a keyword that prints when your python script is ready
  //   // (You might need to add a print("Ready") in your python main function)
  //   if (data.toString().includes("WebRTC Server ready")) {
  //     const win = BrowserWindow.getAllWindows()[0];
  //     if (win) {
  //       win.focus(); // Steal focus back to Electron
  //     }
  //   }
  // });

  pyProc.stdout?.on("data", (data) => {
    console.log("SERVER LOG: ", data.toString());
  });
  pyProc.stderr?.on("data", (data) => {
    console.log("SERVER ERROR: ", data.toString());
  });
};

function exitPyProc() {
  if (pyProc) {
    console.log("Killing server process (tree)...");
    try {
      // execSync BLOCKS the code execution until the command finishes.
      // This guarantees the kill signal is sent before the app quits.
      execSync(`taskkill /PID ${pyProc.pid} /T /F`);
      console.log("Python server terminated.");
    } catch (e) {
      // Ignore errors if the process is already dead
      console.log("Process might already be dead or access denied.");
    }
    pyProc = null;
  }
}

function createWindow() {
  app.commandLine.getSwitchValue("clone-screen") === "true"
    ? createWindowExternalDisplays()
    : createPrimaryWindow();
}

ipcMain.handle("get-json-data", () => {
  return highlightJson;
});

// app.on('ready', createWindow);
app.whenReady().then(() => {
  createWindow();
  createPythonProcess();
});

app.on("window-all-closed", function () {
  if (process.platform !== "darwin") {
    exitPyProc();
    app.quit();
  }
});

app.on("activate", function () {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});

ipcMain.on("getIsDev", (event, arg) => {
  event.returnValue = isDev;
});
ipcMain.on("reloadApp", (event, arg) => {
  if (!isDev) app.relaunch();
  app.exit();
});
