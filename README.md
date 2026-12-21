# FOUR. — MMS102 Multimedia Portfolio

An interactive multi-page multimedia portfolio showcasing our team's work in Image Editing, Video Editing, Audio Editing, and 3D Graphics for MMS102.

## Team Members
- **Zarina Mairambekova** — GitHub: `@Zarina3112`
- **Kairatkhankyzy Nazar** — GitHub: `@neimyzz`
- **Begassilova Arna** — GitHub: `@alkaliiiii`
- **Kausar [Last Name]** — GitHub: `@kaussar1111`

## Launch Instructions
1. Download or clone this repository (if using Git LFS for large media files, run `git lfs pull` after cloning).
2. Open the project folder in VS Code.
3. Run `python3 -m http.server 8000` in the terminal (or click **Go Live** using the VS Code Live Server extension) and open `http://localhost:8000` in your browser.

## Libraries & Dependencies
- **`@google/model-viewer` v4.0.0** (loaded via Google CDN in `3d.html`: `https://ajax.googleapis.com/ajax/libs/model-viewer/4.0.0/model-viewer.min.js`) — used to display interactive 3D `.glb` models with orbit, auto-rotate, and zoom controls.
- **Web Audio API & HTML5 Canvas 2D** (built-in browser APIs) — used for live audio waveform visualization in `audio.html` and interactive 3D projection fallback in `script.js`.
- Built with HTML, CSS, and vanilla JavaScript. No other external frameworks or dependencies.

## Website Animations & Interactivity
- **UI Animations:** Smooth CSS hover/focus transitions on navigation links, buttons, and project cards with consistent timing and easing; respects `@media (prefers-reduced-motion: reduce)`.
- **Canvas 2D Feature:** Live audio waveform visualization using the Web Audio API (and interactive 3D Viewer with rotation and zoom).
- **Responsible Contributors:** Begassilova Arna (CSS styling, UI animations & reduced-motion), Kausar (JavaScript, Canvas 2D & 3D Viewer).

## Source Credits
- 3D viewer component provided by Google `@google/model-viewer` (`modelviewer.dev`).
- All portfolio images, edited videos, audio tracks, and 3D models were created and edited by the team (Zarina Mairambekova, Kairatkhankyzy Nazar, Begassilova Arna, and Kausar).

## Contribution Report
See `contributions_report.csv` and the **Team** page (`team.html`) for the full breakdown of individual and shared responsibilities.
