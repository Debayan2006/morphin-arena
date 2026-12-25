# Morphin Arena

**A fast-paced, cinematic 2.5D browser fighting game.**

[![Play the game](https://img.shields.io/badge/Play-Morphin%20Arena-0e76a8?style=for-the-badge)](https://morphin-arena.vercel.app/)
[![Build](https://img.shields.io/badge/build-2F2D6DA2-35a854?style=flat-square)](https://morphin-arena.vercel.app/)
![Platform](https://img.shields.io/badge/platform-web-252b38?style=flat-square)

## 🎮 Live Demo

**[Play Morphin Arena](https://morphin-arena.vercel.app/)**

No installation required. Open the game in a modern browser, select a fighter, and enter the arena. For the smoothest experience, start with **Auto graphics**.

## About

Morphin Arena combines skill-based combat, distinctive armored heroes, alien bosses, and giant mechanical fighters in cinematic arenas. The project evolved from a workshop prototype into an optimized, deployable browser game through iterative development, testing, and feedback.

## Features

- **21 rigged character models** spanning heroes, alien bosses and giant machines.
- **Eight game modes:** Quick Battle, Story, Arcade, Survival, Training, Tutorial, Colossus Arena and Local Versus.
- **Skill-based combat:** light and heavy attacks, directional combos, blocking, parrying, throws, dodges, special abilities and ultimates.
- **Five cinematic arenas**, textured armor, dynamic lighting, realistic contact shadows, and distinct combat sound effects.
- **Responsive controls** for keyboard, mobile touch and supported controllers.
- **Progression and replayability:** XP, mastery, unlockable skins, achievements and saved progress.
- **Adaptive performance:** Auto, Low, Medium, High and Ultra graphics; compressed assets, lazy loading and reused rendering resources.
- **Installable web app:** fullscreen landscape mode and offline support after compatible installation/caching.

## Controls

Default keyboard bindings (remappable in Settings):

| Action | Key |
|---|---|
| Move left / right | A / D |
| Jump / crouch | W / S |
| Light / heavy attack | J / K |
| Guard / timed parry | L |
| Dash / roll | Shift + direction |
| Throw | G |
| Sidestep | Q / E |
| Special abilities | 1 / 2 / 3 |
| Ultimate | 4 |
| Finisher (when available) | Space |
| Fullscreen | F |

Arrow keys also work in solo play. Mobile touch controls are available in landscape mode. The in-game tutorial explains directional combos and advanced mechanics.

## Performance Optimization

The production build was optimized in response to workshop feedback, while retaining the existing combat system, characters and visual design.

| Metric | Previous build | Optimized build |
|---|---:|---:|
| Initial download | 28.81 MB | **0.98 MB** |
| First interactive screen | 1.96 s | **0.47 s** |
| Complete web build | 29.03 MB | **15.01 MB** |
| Normal combat | 39.9 FPS | **52.4 FPS** |
| Giant robot combat | 27.4 FPS | **49.3 FPS** |
| Menu JavaScript memory | 74.2 MB | **1.97 MB** |

*Reported measurements from the development benchmark in Chromium using software rendering (2 CPU cores, 8 GB RAM). Performance varies by device and graphics settings.*

The development regression suite reported successful checks for all 21 rigs, 60 ability bindings, 65 bot encounters, audio synchronization, mobile multi-touch, rematches, progression saves, offline play and cache upgrades.

## Technology & Build

- **HTML5, CSS and JavaScript** – interface, game loop and interactions
- **Canvas / WebGL and GLB assets** – rigged 3D characters, lighting and visual effects
- **Web Audio** – event-synchronized, layered combat effects
- **Service worker / Web App Manifest** – installable and offline-ready web experience
- **Vercel** – static production hosting
- **OpenAI Codex** – AI-assisted development and iterative testing

This repository contains the optimized, runnable production build.

```text
morphin-arena/
├── index.html
├── a/                       # Optimized scripts, styles and game assets
├── manifest.webmanifest
├── sw.js
├── icon192.png
├── icon512.png
└── README.md
```

### Run locally

Clone or download the repository, then serve the files from the repository root. For example, with Python installed:

```bash
python -m http.server 8000
```

Open `http://localhost:8000` in a modern browser.

## Credits

Created by **Debayan Bhowmik** as an AI-assisted game development project. Character designs and sound effects were developed or sourced for this project; third-party assets remain subject to their applicable licenses. This is an independent fan-inspired project, not an official Power Rangers or VALORANT product.

---

**Play:** [morphin-arena.vercel.app](https://morphin-arena.vercel.app/)  
**Repository:** [Debayan2006/morphin-arena](https://github.com/Debayan2006/morphin-arena)
