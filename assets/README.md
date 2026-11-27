# Portfolio Media Assets

Place your custom video thumbnails and (optionally) small compressed `.mp4` clips in this folder.

## Recommended Thumbnail Specs
- **Format:** `.jpg` or `.webp` (fast loading on GitHub Pages)
- **Resolution:** `1280x720` (16:9) or `1920x1080`
- **File Size:** Keep each image under `300 KB`

## Keeping Video Hosting GitHub-Friendly
GitHub repositories work best when kept lightweight (individual files over `100 MB` are blocked by Git, and large repos slow down cloning).
- **Recommended:** Upload your finished edits as Unlisted/Public videos on **YouTube** or **Vimeo**, then paste the link into `data-video-src` inside `index.html` and set `data-video-type="embed"`.
- **Optional Local Clips:** If you want a short local `.mp4` (under `15 MB`, e.g., a 15–30s compressed H.264 preview), place it in `./assets/` and set `data-video-type="mp4"` and `data-video-src="./assets/your-clip.mp4"`.
