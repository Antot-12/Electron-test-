// electron.js
const { app, BrowserWindow, Menu, ipcMain } = require("electron");
const path = require("path");
const fs = require("fs");

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1000,
    height: 700,
    backgroundColor: "#000000",
    webPreferences: {
      // Preload script (safe bridge between frontend and Node.js APIs)
      preload: path.join(__dirname, "preload.js"),
    },
  });

  if (process.env.NODE_ENV === "development") {
    // Load Next.js dev server during development
    mainWindow.loadURL("http://localhost:3000");
    mainWindow.webContents.openDevTools();
  } else {
    // Load static export (out/index.html) in production
    mainWindow.loadFile(path.join(__dirname, "out", "index.html"));
  }

  // App menu
  const template = [
    {
      label: "File",
      submenu: [{ role: "quit" }],
    },
    {
      label: "Help",
      submenu: [
        {
          label: "About",
          click: () => {
            // Send an IPC message to renderer when "About" is clicked
            if (mainWindow) {
              mainWindow.webContents.send("show-about");
            }
          },
        },
      ],
    },
  ];
  const menu = Menu.buildFromTemplate(template);
  Menu.setApplicationMenu(menu);
}

const notesPath = path.join(app.getPath("userData"), "notes.txt");

// Save note text to file
ipcMain.handle("save-note", async (_, text) => {
  fs.writeFileSync(notesPath, text, "utf8");
  return "saved";
});

// Load note text from file
ipcMain.handle("load-note", async () => {
  if (fs.existsSync(notesPath)) {
    return fs.readFileSync(notesPath, "utf8");
  }
  return "";
});

app.whenReady().then(createWindow);

app.on("window-all-closed", () => {
  // On macOS, apps generally stay open until Cmd+Q
  if (process.platform !== "darwin") app.quit();
});

app.on("activate", () => {
  // On macOS, recreate a window if the dock icon is clicked
  if (mainWindow === null) createWindow();
});
