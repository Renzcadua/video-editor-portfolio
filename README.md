# Video Editor Portfolio Website (Static / GitHub Pages Ready)

A dark-mode, studio-inspired static portfolio website built with pure **HTML5**, **CSS3**, and **Vanilla JavaScript** — ready to host for free on **GitHub Pages** (`https://<username>.github.io/<repo-name>/`).

## Project Files

- `index.html` — Semantic page structure, sample text, clip cards, and `EDIT HERE` comments
- `style.css` — Studio obsidian dark-mode theme, responsive grids, and interactive modal styles
- `script.js` — Category filtering, interactive video/demo preview modal, email copy, and static contact form handler
- `assets/` — Lightweight placeholder SVG thumbnails and favicon (replace with your own `.jpg` / `.webp` thumbnails)
- `.nojekyll` — Ensures GitHub Pages serves files directly without Jekyll processing

## Quick Customization

1. Open `index.html` and search for `EDIT HERE` or `[SAMPLE]`.
2. Replace the name, tagline, bio, email, social handle, and clip descriptions.
3. Drop custom thumbnails into `./assets/` and update the `<img>` `src` paths.
4. For each video clip, update `data-video-type` and `data-video-src`:
   - **YouTube / Vimeo (Recommended for GitHub Pages):** `data-video-type="embed"` and paste the video URL into `data-video-src`.
   - **Short local `.mp4` (< 15 MB):** `data-video-type="mp4"` and `data-video-src="./assets/your-clip.mp4"`.
