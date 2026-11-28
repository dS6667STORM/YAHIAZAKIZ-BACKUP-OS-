# yahiazakiz browser (static Scramjet build)

A static site: `index.html` (tabs, address bar, search) plus the Scramjet client files. It has no server of its own.
Network traffic goes through a **Wisp server** (default: `wss://yahiazakiz-browser.onrender.com/wisp/`, the one your OS already uses).

## Build
```
npm install
npm run build        # creates ./dist
```
`dist/` is the whole site. Test locally with `npm run preview` (http://localhost:3000 counts as secure for service workers).

## Deploy (Render Static Site)
- Build command: `npm install && npm run build`
- Publish directory: `dist`
- Put it on its own address, e.g. `https://yahiazakiz-scramjet.onrender.com/`.

Rules for any host:
1. **HTTPS** (service workers do not run on plain http, except localhost).
2. **Site root.** `sw.js` must be served from `/` so it covers the `/~/sj/` proxy prefix. GitHub *project* pages (`user.github.io/repo/`) are a subfolder, so they do not work; use Render, Cloudflare Pages, Netlify, or a custom domain.
3. **Separate address from the OS.** Do not host it on the same origin as yahiazakiz OS, so proxied pages can never reach the OS's saved data.
4. Do not cache `/sw.js` aggressively on a CDN.

## Connect it to the OS
Open **yahiazakiz browser** in the OS, paste the site address once, and press **Use Scramjet**. The OS passes its saved Wisp server to the site as `?wisp=...`. The **Engine…** button switches back to the classic browser.

## Wisp server
The browser only needs a reachable Wisp server. Change it with the ⚙ button, or host your own with `@mercuryworkshop/wisp-js`.

## Notes
- Built from the Scramjet wiki's "Install into an existing app, Option B (static hosting)" layout. Versions are `latest`; if a build ever fails with a version-mismatch error, pin `@mercuryworkshop/scramjet-controller` to an earlier version.
- The address bar follows page navigation when `@mercuryworkshop/scramjet-utils` exposes `UrlWatcherPlugin`; otherwise it shows the last address you typed.


## iPhone / iPad Service Worker limitation

Scramjet requires a Service Worker. This project detects when the browser context
does not expose Service Workers and provides recovery guidance. An app cannot enable
Service Workers inside a WebView that disables them. Open the deployed HTTPS browser
URL directly in Safari in a normal (non-Private) tab. Avoid loading this Scramjet
browser inside an OS iframe on iOS.

The package manifest explicitly includes `@mercuryworkshop/scramjet`, which the build
script copies into `dist/scramjet`.
