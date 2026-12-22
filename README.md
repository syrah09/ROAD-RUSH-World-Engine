# READRUSH 🚦

**Run. Dodge. Learn the rules of the road.**

[Play READRUSH](https://readrush-game.vercel.app/) · [Run locally](#run-locally) · [Contribute](CONTRIBUTING.md) · [Development history](docs/DEVELOPMENT_DOCUMENTATION.md)

READRUSH is a three-lane browser game adapted from the open-source [Subway Rush](https://github.com/AmineDehane/subway-surfers) project. Dodge hazards and answer questions while the runner keeps moving.

> **Project status: playable prototype / work in progress.** The current questions are general road-safety examples, **not an official LTO exam bank**. Do not use the prototype as an authoritative source for traffic laws, penalties, or licensing requirements.

## Your first run

1. Select **Road safety**, choose **Beginner**, then press **Start adventure**.
2. Switch lanes, jump or roll to dodge hazards. When a question appears, keep steering. You have **20 seconds** to answer.
3. A wrong choice becomes unavailable. Try another before the timer runs out. A correct answer opens the gate and earns **5 coins**.
4. Get **10 correct answers** in one run to unlock **Free Run**, where the chase continues without quizzes.

This prototype is for practice. It doesn’t offer licensing, certification or real driving instruction.

The menu also offers languages, sign language, mathematics, coding and custom lessons. For a two-player session, choose **Multiplayer** and use **Create room** on one device and **Join room** on the other. Connectivity can vary by network.

## Controls

| Action | Keyboard | Touch |
| --- | --- | --- |
| Change lane | ← / → or A / D | Swipe left / right |
| Jump | ↑, W or Space | Swipe up |
| Roll / fast drop | ↓ or S | Swipe down |
| Answer quiz | Press 1–4 for the corresponding choice or click it | Tap a choice |

## Run locally

No build tools or package installation are required. Use a local HTTP server because the app uses JavaScript ES modules:

```bash
git clone https://github.com/syrah09/ROAD-RUSH-World-Engine.git
cd ROAD-RUSH-World-Engine
python3 -m http.server 8000 --bind 127.0.0.1
```

Open <http://127.0.0.1:8000/> and look for **Start adventure**. Run the server from the directory containing `index.html`. Press Ctrl+C in the terminal to stop it.

See [CONTRIBUTING.md](CONTRIBUTING.md) for the Node.js tests and browser checks.

## Deploy

### GitHub Pages

In repository **Settings → Pages**, select **Deploy from a branch**, choose **main** and **/(root)**, then save. Once GitHub Pages deploys, the intended address is:

https://syrah09.github.io/ROAD-RUSH-World-Engine/

### Vercel (recommended)

1. Connect the **Vercel** integration and import `syrah09/ROAD-RUSH-World-Engine` from GitHub.
2. Choose **Other** as the framework preset if prompted. This is a static site with no package install or build step.
3. Keep the project root as `./`, and deploy. The included `vercel.json` sets the output directory to the repository root.
4. Enable Git-based automatic deployments for future changes to `main`.

### Docker (optional)

```bash
docker build -t lto-road-rush .
docker run --rm -p 8080:80 lto-road-rush
```

Open **http://localhost:8080**. The container serves the existing HTML, JavaScript modules, assets, and vendored Three.js through Nginx. It does not require a Node.js runtime.

After deployment, verify the hosted URL and complete a browser playthrough before sharing it.

## Project structure

```text
ROAD-RUSH-World-Engine/
├── index.html              # Canvas, HUD, menus, accessible quiz overlay
├── src/
│   ├── main.js             # Existing Three.js runner and checkpoint integration
│   └── quiz/
│       └── questions.js    # Question content, selection, answer evaluation
├── assets/                 # Optional player.glb and art assets
├── vendor/three/           # Bundled Three.js dependency
├── LICENSE                 # Original MIT license
└── README.md               # Product concept, scope, usage and credits
```

### Development guidelines

- **Keep question content separate from game logic.** Each question has a stable ID, topic, prompt, choices, answer index, and explanation.
- **Keep rendering separate from scoring.** The quiz module exports pure functions; the runner controls pausing and UI.
- **Do not hardcode legal penalties or licensing rules** without a dated, official source and review.
- Use clear variable names, short functions, accessible labels, and avoid unnecessary dependencies.
- Test desktop/mobile input, the live quiz countdown, collision handling, and answer feedback before release.
- Prefer incremental refactoring of the inherited `src/main.js` over rewriting the physics engine without tests.

## Educational content and verification

The initial examples cover STOP signs, pedestrians, helmets, distracted driving, turning, and emergency vehicles. They are general safety questions and should be checked before public use.

For future LTO-specific questions, prioritize:
- [LTO official website](https://lto.gov.ph/) for current publications and guidance.
- [Official Gazette of the Philippines](https://www.officialgazette.gov.ph/) for the text of applicable laws.
- The actual statute or LTO issuance number, publication/update date, and source URL recorded alongside each question.

A future content review should distinguish **law**, **regulation**, **guidance**, and **gameplay simplification**. This project is independent and **not affiliated with or endorsed by the LTO**.

## Attribution and licensing

- **Original runner:** [AmineDehane/subway-surfers](https://github.com/AmineDehane/subway-surfers), MIT-licensed. This repository is a fork with educational gameplay additions.
- **Three.js:** © three.js contributors, MIT (bundled in `vendor/three/`).
- **Original game inspiration:** Subway Surfers by SYBO Games. This fan-made learning prototype is not affiliated with SYBO and does not use official Subway Surfers assets.
- **Educational adaptation:** Daisy09-dev.

See [LICENSE](LICENSE) for the repository's license.

## Roadmap

1. **MVP:** Timed quiz challenges and coin rewards are implemented.
2. **Content quality:** Review questions against official LTO materials and add source metadata.
3. **Philippine road setting:** Introduce road signs and themed obstacles without compromising gameplay clarity.
4. **Learning analytics:** End-of-run accuracy, category feedback, and accessible review mode.
5. **Quality assurance:** Automated tests for quiz logic, mobile usability, and regression testing.

**Mission:** Help players remember road-safety principles through repeatable practice.

## Incoming memes and personal audio

Incoming memes advance toward the runner in a lane; switch lanes to avoid collisions. Existing quiz chases remain. Select a personal audio file from the menu to replace the original soundtrack locally, or reset to original music. Use only properly licensed tracks. Optional custom image files remain local to the current browser session.
