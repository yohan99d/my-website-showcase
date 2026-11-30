# Hosting TICAdvisor on cPanel (static)

The app is a React site. It can be exported as plain static HTML — no Node.js on the server.

## 1. Build the static site

```bash
bun install
bun run build:static
```

This prerenders every page to HTML:

```
dist/client/
  index.html            ->  /
  services/index.html   ->  /services
  about/index.html      ->  /about
  events/index.html     ->  /events
  contact/index.html    ->  /contact
  assets/ fonts/ images/ ...
  .htaccess
```

## 2. Upload

Upload the **contents of `dist/client`** (including the hidden `.htaccess`) into
`public_html` (or the subdomain's document root) via cPanel File Manager or FTP.

The included `.htaccess` handles clean URLs, client-side routing fallback,
gzip compression and asset caching.

## 3. Brochures and QR code

- Brochure files live in `public/downloads/`: `brochure.pdf` and `restaurant-audit-brochure.pdf`.
  Replace them with your real PDFs (same file names) **before** running `bun run build:static`,
  or upload them afterwards to `public_html/downloads/` in cPanel File Manager.
- The QR code (`public/brochure-qr.svg`, printable PNG `public/brochure-qr.png`) opens
  `https://www.ticadvisor.com/about#brochures` and scrolls straight to the download buttons.
- Make sure the domain opens with `www` and HTTPS (cPanel → Domains → Force HTTPS Redirect, and
  SSL/TLS Status → run AutoSSL) so the QR link works for everyone.
- Test: open `https://www.ticadvisor.com/about#brochures` on your phone and tap each button.

## 4. Logos and images

All logos are plain files in `public/client-logos/` and `public/`, so they load on localhost
(`bun run dev`) and on cPanel without any external service.

## Notes

- The contact form is front-end only. For real submissions on cPanel, point it at a
  PHP mail script or a third-party form endpoint (e.g. FormSubmit, Formspree).
- Re-run `bun run build:static` and re-upload after every content change.
