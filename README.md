# Nightfall Survival

A lantern-lit arcade survival game: thirty stages across six dark regions, six bosses.
It's an installable Progressive Web App and works offline once loaded.

**Controls:** drag anywhere to move on phones · WASD or arrow keys on desktop, `P` to pause, `M` to mute.

## Install on your device
- **Android / Chrome / Edge:** open the site and choose *Install app* (or *Add to Home screen*).
- **iPhone / iPad (Safari):** tap Share, then *Add to Home Screen*.

## Hosting on GitHub Pages
1. In the repository, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
2. Push to `main`. The workflow in `.github/workflows/pages.yml` publishes the site to
   `https://<user>.github.io/<repo>/`.

All paths are relative, so the game works from a project subpath as well as a custom domain.

## Project layout
| Path | What it is |
| --- | --- |
| `index.html` | The whole game (HTML, CSS and JS in one file) |
| `manifest.webmanifest` | PWA manifest: name, colours, icons, fullscreen display |
| `sw.js` | Service worker that caches everything for offline play |
| `icons/` | App icon (`icon.svg` is the source) and the PNG sizes made from it |
| `fonts/` | Self-hosted Pixelify Sans (SIL OFL 1.1) so text renders offline |
| `scripts/render-icons.js` | Re-renders the PNG icons from `icons/icon.svg` with Playwright |

## Releasing an update
When you change any file, bump `VERSION` in `sw.js` (for example `nightfall-v2`).
Players get the new version the next time they open the game while online.

To change the icon, edit `icons/icon.svg` and run `node scripts/render-icons.js`.
