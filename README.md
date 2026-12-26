# KEPLER FRONT

A 3D sci-fi shooter built for a university physics course. The laws of physics are the weapon: every bullet, grenade, jump, and rover turn is driven by the equations you learn in class.

**Play it:** https://andreyabi31-web.github.io/KEPLER-FRONT/

> In 2187 the rogue AI **TITAN** hacks Kepler Station on the planet Kepler-186f. You are Lieutenant Arka, wearing a prototype Exo-Suit. Retake eleven sectors, rescue the scientists, restore the generators, and destroy the Titan core.

## Features

- **Open-world 3D combat** with three weapons, grenades, a jetpack, an orbital strike, and a drivable rover.
- **11 story sectors**, each built around a physics topic, with a briefing, a quiz question, and a mission debriefing report.
- **Physics Sandbox (K):** change gravity, mass, elasticity, and air resistance, launch objects (J), and watch momentum and energy totals. Includes ready-made elastic and inelastic collision experiments.
- **Night Vision (V):** a computer-vision demo that detects enemies by color, tracks them between frames, and marks them with brackets.
- **Living world:** day and night cycle, dust storms, meteor showers, ambient audio, and dynamic music that changes between exploration, combat, and boss fights.
- **Story events:** SOS distress signals, scientist rescues, a base that grows with each rescue, and TITAN hunter units.
- **Voice:** KAI-7 and the NPCs speak English using the browser's text-to-speech (press `U` to switch between speech, beep-only, and off).
- **Online co-op** for up to 4 players using a direct browser-to-browser (WebRTC) connection.
- **Settings:** quality, resolution, music and effects volume, and a progress reset button.

## Physics topics (Giancoli, 7th edition)

| Chapter | Topic | Where it appears |
| --- | --- | --- |
| 1 | Measurement and SI units | All HUD panels use SI units |
| 2 | One-dimensional kinematics | Jumping, jetpack, falling supply crates |
| 3 | Vectors and projectile motion | Bullets, grenades, meteors |
| 4 | Newton's laws, friction | Ice zone, recoil, rover, free-body diagram panel |
| 5 | Circular motion and gravitation | Banked curves, Kepler's laws, orbital strike |
| 6 | Work, energy, and power | Spring pads, energy panel, bullet damage as kinetic energy |
| 7 | Momentum and collisions | Impulse, rover impacts, grenade fragments, sandbox |

An in-game **Physics Codex (C)** and a laboratory (L) explain the equations and let you run experiments.

## Controls

| Action | Keys |
| --- | --- |
| Move | `W` `A` `S` `D`, `Shift` to sprint |
| Jump / jetpack | `Space` (hold in the air for the jetpack) |
| Shoot / scope | Left click / right click (`Z` toggles zoom) |
| Reload / switch weapon | `R` / `1` `2` `3` |
| Grenade | `G` (hold to preview the trajectory) |
| Orbital strike | `Q` (unlocked in Sector 4) |
| Rover | `F` |
| Medkit / share | `H` / `B` ammo, `N` medkit |
| Interact (shop, NPCs, revive) | `E` |
| Night Vision | `V` |
| Physics Sandbox / launch object | `K` / `J` |
| Laboratory / Codex | `L` / `C` |
| Formula panel / graphs / stats | `Tab` / `T` / `I` |
| Music / NPC voice | `M` / `U` |
| Pause | `Esc` |

Gamepads are detected automatically.

## Playing online

1. Everyone opens the same game page.
2. Everyone enters the **same room code** (any name you make up, for example `team7`) and their own callsign.
3. Click **Start online**.

The first player to join acts as the host and should not leave before the others finish. Internet access is required because the networking library (PeerJS) is loaded from a CDN.

## Run locally

The game is a single self-contained `index.html`. Open it in a modern browser (Chrome or Edge recommended), or serve the folder:

```bash
npx serve .
```

three.js and PeerJS are loaded from a CDN, so an internet connection is needed the first time.

## Tests

A lightweight smoke test checks that the page is well formed, that the game script parses, and that the lobby elements exist.

```bash
npm test
```

## Deploy

- **GitHub Pages:** put `index.html` in the repository root and enable Pages for the `main` branch.
- **itch.io:** zip `index.html` at the root of the archive, upload it as an **HTML** project, and tick *This file will be played in the browser*.

## Tech

three.js, the Web Audio API, the Web Speech API, WebRTC (PeerJS), and plain JavaScript in one file.

## Credits

Developed by students of Universitas Negeri Semarang for a Physics course:

- Andrey Arya B. Ibrahim
- Arya Seta Bimantara
- Muhammad Rizal Alamsyah
- Athar Reza Azizullah

## License

MIT. See [LICENSE](LICENSE).
