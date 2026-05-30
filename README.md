# Pearcy's Freeby Jeebies - PWA deployment

## Files in this drop

- `index.html` - the app (same as `playimdb-finder.html`, renamed for hosting)
- `manifest.json` - declares the PWA's name, icons, theme, start URL
- `sw.js` - service worker (precaches the app shell, lets TMDb/posters hit network)
- `icon-192.png`, `icon-512.png` - launcher icons
- `icon-512-maskable.png` - maskable variant for Android's adaptive icon shapes

All six files must sit in the same directory on your host.

## Quick deploy on GitHub Pages (free)

1. Create a new GitHub repo, e.g. `freeby-jeebies`.
2. Drop all six files into the repo root and commit.
3. Repo Settings -> Pages -> Source: `main` branch, `/ (root)` folder, Save.
4. Wait a minute. Your app is live at `https://<your-username>.github.io/freeby-jeebies/`.

Any static host works (Netlify, Cloudflare Pages, your own server). The only requirements are HTTPS (PWAs require it - GitHub Pages serves HTTPS by default) and that all six files are served from the same path.

## Installing on Android

1. Open the hosted URL in Chrome on your phone.
2. Either:
   - Chrome should show an install prompt after a few seconds, or
   - Tap the three-dot menu -> "Install app" / "Add to Home screen".
3. A launcher icon appears. Tap to open - the app runs full-screen with no browser chrome.

## Updating the app

Change a file, push to your repo. The service worker checks for a new version on next launch:

- Static-asset updates (icons, manifest) take effect on next launch automatically.
- Updates to `index.html` or `sw.js` take effect on the launch *after* next (standard PWA behaviour - the new SW installs in the background, activates next time).

If you want a forced update during testing: bump the `CACHE_VERSION` string at the top of `sw.js`. The activate step purges old caches.

## Notes

- **First launch online required.** The service worker needs the network on first run to cache the shell. After that, the app shell works offline; searches still need network for TMDb.
- **API key stays per-device.** localStorage is scoped to the install origin, so each device enters the key once (or imports a library export that carries it).
- **Streams still open externally.** "Open stream" uses `target="_blank"`, which on Android opens the device's default browser. Keep that set to Firefox + uBlock Origin for clean playback.
