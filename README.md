# Dorrin Fine Jewelry (جواهری دُرّین)

A Persian (RTL) scroll-driven luxury jewelry boutique showcase built with Next.js, React, and TypeScript.

## Features

- **Scroll-driven video journey**: Synchronizes `<video>` playback to scroll progress with flat dwell pauses at each showcase chapter (`0.0s` exterior, `4.5s` solitaire ring, `7.2s` necklace & earrings set, `10.2s` tennis bracelet & drop earrings, `12.8s` boutique salon, `15.55s` storefront sign).
- **Editorial split cards**: Compact picture-detail cards paired with unique atelier, gemological, and client-service companion panels that slide in on arrival and clear between transitions.
- **Storefront-sign footer**: Transparent footer typography pinned directly inside the brass-framed marble storefront sign at the end of the video.
- **Private appointment modal**: Native `<dialog>` booking form for private gallery visits.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Build (Static Export)

```bash
npm run build
```

Outputs a static export to `out/`. Note that scroll-scrubbing `<video>` requires a web server that supports HTTP `Range` requests (`206 Partial Content`).
