# ANAS PS4

A lightweight, responsive static PS4 portal for firmware-aware browser-host launching, homebrew references, and local console services.

## Pages

- `index.html` — ANAS PS4 home page
- `pages/firmware.html` — Firmware directory for the requested 11.00–14.00 range
- `pages/exploit-host.html` — Branded launcher that selects a firmware and opens the live WebKitty host
- `pages/services.html` — Jailbreak/flash service and authorized game-setup offers
- `pages/contact.html` — WhatsApp and phone contact
- `404.html` — Custom not-found page

## Important: what this project actually hosts

ANAS PS4 is the branded selector and service portal. The exploit engine is **WebKitty**, maintained by ArabPixel, and opens at:

- Live host: <https://webkitty.arabpixel.net/>
- Source and current compatibility matrix: <https://github.com/ArabPixel/WebKitty>

The upstream WebKitty project lists separate exploit chains by firmware. The firmware selector in this site is informational and routes the visitor to the upstream host; it does not duplicate, modify, or bundle WebKitty exploit code or payload binaries. The selected firmware is also detected by the upstream host itself.

WebKitty is licensed AGPL-3.0-or-later. This site does not redistribute its code or payloads. See the upstream repository for its license, credits, supported firmware matrix, current release notes, and instructions.

## Run locally

No build step, package manager, backend, or paid service is required. Open `index.html` in a browser, or run a static server from this directory:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy to GitHub Pages

1. Create a public GitHub repository named `anas-ps4` under your account.
2. Push the contents of this folder to the `main` branch (`index.html` must be at repository root).
3. In **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. The site will be available at `https://<YOUR-USERNAME>.github.io/anas-ps4/` after Pages finishes deploying.

The project uses relative paths for local assets and works from the repository subpath.

## Updating

Edit the HTML/CSS/JS files, commit and push to `main`. GitHub Pages publishes the update after its deployment workflow finishes.

## Firmware references

Firmware chains shown by the ANAS PS4 selector are based on the WebKitty repository's published compatibility table. Firmware-specific details can change; re-check the upstream table before every use. PPPwn is a separate method whose own project documents support through 11.00; it is not the universal browser host.

Additional reading:

- [WebKitty live host](https://webkitty.arabpixel.net/)
- [WebKitty source and compatibility table](https://github.com/ArabPixel/WebKitty)
- [ConsoleMods PS4 Standard Jailbreak Guide](https://consolemods.org/wiki/PS4%3AStandard_Jailbreak)
- [PPPwn source](https://github.com/TheOfficialFloW/PPPwn)

## Services and contact

The service page advertises **PS4 Game Setup — 30 DH** and **Flash PS4 — 100 DH**. Game setup is limited to homebrew, legally distributable titles, and content the customer owns or is authorized to use. No pirated game packages are offered.

Contact: `0608754477` (WhatsApp link uses Morocco's international number format).

## Browser compatibility

The pages use plain HTML, CSS and conservative JavaScript without a framework or build dependencies. The design is PS4-browser-conscious, but a physical PS4 browser test has not been performed. The actual exploit engine is a third-party host, so its availability and compatibility are controlled by its maintainers.

## License

See `LICENSE` for the ANAS PS4 portal source. WebKitty and all third-party components remain under their own upstream licenses.
