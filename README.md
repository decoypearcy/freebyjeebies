# Pearcy's Freeby Jeebies - PWA deployment

## Files

- `index.html` - the app
- `manifest.json` - declares the PWA's name, icons, theme, start URL
- `sw.js` - service worker (precaches the app shell, lets TMDb/posters hit network)
- `icon-192.png`, `icon-512.png` - launcher icons
- `icon-512-maskable.png` - maskable variant for Android's adaptive icon shapes

## Installing on Android

1. Open the hosted URL in Chrome on your phone.
2. Either:
   - Chrome should show an install prompt after a few seconds, or
   - Tap the three-dot menu -> "Install app" / "Add to Home screen".
3. A launcher icon appears. Tap to open - the app runs full-screen with no browser chrome.

## Notes

- **API key stays per-device.** localStorage is scoped to the install origin, so each device enters the key once (or imports a library export that carries it).
- **Streams open externally.** "Open stream" uses `target="_blank"`, which on Android opens the device's default browser. Keep that set to Firefox + uBlock Origin for clean playback.
