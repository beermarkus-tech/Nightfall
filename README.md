# Nightfall Survival

A lantern-lit arcade survival game: thirty stages across six dark regions, six bosses.
It's an installable Progressive Web App and works offline once loaded.

**Controls:** drag anywhere to move on phones · WASD or arrow keys on desktop, `P` to pause, `M` to mute.

## Features
- **Weapon evolutions:** max a weapon (level 8) while also carrying its partner, and it can evolve.
  The pairs are Lantern gun + Chain spark, Moon blades + Flare ring, and Scattergun + Seeker wisps.
  The pause screen lists every evolution and your progress towards it.
- **Music** generated live in the browser: each region has its own scale and tempo, extra layers
  come in as the horde grows, and boss fights add drums. Toggle it on the title or pause screen.
- **Weather and lighting per region:** fireflies in the Clearing, fog in the Bog, rain and
  lightning over the Ruins, falling leaves and deeper dark in the Woods, embers and flickering
  light in the Ashlands, a pulsing dark at the Heart, snow in the endless night. Your light
  shrinks as your health drops. Flashes are toned down when the device asks for reduced motion.
- **Obstacles:** broken walls and pillars in Old Ruins, tree trunks in Deep Woods. You slide along
  them, and they stop enemy shots (yours pass over). Most enemies steer around them; ghosts and
  bats fly over, and bosses and charging chargers smash through. Objectives always have open ground.
- **Vibration** on supported phones (Android) for hits, level-ups, elite and boss kills, stage
  clears and evolutions. Toggle it on the title or pause screen.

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
When you change any file, bump `VERSION` in `sw.js` (for example `nightfall-v3`).
Players who already have the game see a "New version ready · tap to update" button on the title,
intro and pause screens. It never shows mid-fight, and the game never reloads on its own.

To change the icon, edit `icons/icon.svg` and run `node scripts/render-icons.js`.
