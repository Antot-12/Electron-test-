const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("electronAPI", {
  saveNote: (text) => ipcRenderer.invoke("save-note", text),
  loadNote: () => ipcRenderer.invoke("load-note"),
  onShowAbout: (cb) => ipcRenderer.on("show-about", cb)
});
