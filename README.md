# Dark Neon Electron

A **Next.js + Electron** desktop app with a neon dark UI.  
Runs as both a static web app (GitHub Pages) and a native desktop application (Windows, macOS, Linux).  

---

## 🚀 Features
- Built with **Next.js 15** and **TailwindCSS**  
- Packaged with **Electron** for desktop use  
- Works offline in production build (loads static files from `out/`)  
- Menu with **About** dialog  
- IPC example: save and load notes from the local filesystem  
- Deployable to **GitHub Pages**: [Demo Link](https://antot-12.github.io/Electron-test-/)

---

## 📦 Installation

Clone the repository:
```bash
git clone https://github.com/Antot-12/Electron-test-.git
cd Electron-test-
npm install
````

---

## 🖥️ Development

Run Next.js + Electron together:

```bash
npm run dev
```

* Starts Next.js dev server at `http://localhost:3000`
* Opens Electron window loading that server
* Supports hot reload for React components

---

## 🔨 Production Build

Build static files:

```bash
npm run build
```

Run Electron in production mode:

```bash
npm start
```

Electron will load `out/index.html` directly (works offline).

---

## 📦 Packaging

Create installers (`.exe`, `.dmg`, `.AppImage`):

```bash
npm run dist
```

Installers will be available in the `release/` folder.

---

## 🌐 Deploy to GitHub Pages

Build and deploy static site:

```bash
npx gh-pages -d out
```

Live site: [https://antot-12.github.io/Electron-test-/](https://antot-12.github.io/Electron-test-/)

---

## 📂 Project Structure

```
dark-neon-electron/
 ├─ app/              # Next.js frontend (React + TailwindCSS)
 ├─ out/              # Static export (generated after build)
 ├─ release/          # Electron installers (generated after dist)
 ├─ electron.js       # Main Electron process
 ├─ preload.js        # IPC bridge between Electron and React
 ├─ package.json      # Scripts and dependencies
 └─ next.config.js    # Next.js config (static export + GitHub Pages setup)
```

---

## ⚡ Scripts Overview

| Command               | Description                                |
| --------------------- | ------------------------------------------ |
| `npm run dev`         | Run Next.js + Electron in development mode |
| `npm run build`       | Build Next.js static export (`out/`)       |
| `npm start`           | Run Electron in production mode            |
| `npm run dist`        | Package Electron app into installers       |
| `npx gh-pages -d out` | Deploy static site to GitHub Pages         |

---
