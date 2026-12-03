# HALO BROWSER — HEAVEN EDITION 1 (Vercel)

A responsive browser-style web app shell with a sky/pearl/gold interface, tab UI, address/search bar, shortcuts, local bookmarks, local history, and light/dark appearance.

## Deploy on Vercel

1. Create a GitHub repository named `halo-browser` (or a new repository such as `halo-browser-vercel`).
2. Upload the **contents** of this folder to the repository root. Do not upload the enclosing folder as a nested folder.
3. In Vercel, choose **Add New → Project**, then import the GitHub repository.
4. Use these settings:
   - Framework Preset: **Other**
   - Root Directory: `./`
   - Build Command: leave blank / override disabled
   - Output Directory: `public` (the included `vercel.json` also sets this)
   - Install Command: leave the default; no dependencies are required
5. Select **Deploy**. Vercel will provide a `vercel.app` URL when deployment succeeds.

## Health check

Open `/api/health` on your deployed domain. It should return JSON similar to:

```json
{"status":"ok","app":"Halo Browser","edition":1,"hosting":"Vercel"}
```

## Important scope

This edition opens destinations directly in an iframe or a separate browser tab. Many sites intentionally block iframe embedding; use **Open in new tab** when that happens. Network, school, and workplace access controls remain in force. This project does not include an unrestricted proxy, filter bypass, or a service intended to evade a school's controls. A Scramjet-based sandbox can be added only for web content you own or are explicitly authorized to test, not to bypass a school's controls.

## Data and limitations

- Bookmarks, history, theme, and shortcuts are stored in the current browser's local storage; they do not sync between devices.
- This is a static frontend plus a small Vercel health-check function; it is not an unrestricted proxy or a full remote-browser service.
- The project has not been deployed to your Vercel account. You must connect the repository and authorize deployment.
