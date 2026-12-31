# Frontend

[Türkçe](../tr/stack/02-arayuz.md)

## Core

| Package | Version | Used for |
|---|---|---|
| Next.js | 16.5.3 | Dashboard, marketing site, customer sites |
| React / React DOM | 19.3.1 | UI |
| Tailwind CSS | 4.3.5 | Styling |
| Astryx (`@astryxdesign/core`) | 0.7.36 | Design system |
| StyleX | 0.19.2 | Atomic CSS-in-JS |

## Component helpers

| Package | Version | Used for |
|---|---|---|
| lucide-react | 1.97.0 | Icons |
| clsx | 2.1.1 | Class names |
| tailwind-merge | 3.7.3 | Merging Tailwind classes |
| class-variance-authority | 0.7.1 | Component variants |
| @dnd-kit/core, sortable, utilities | 6.3.1, 10.0.0, 3.2.2 | Drag and drop |
| driver.js | 1.14.0 | In-app guided tours |
| Leaflet + OpenStreetMap | 1.9.4 | Maps |
| qrcode | 1.5.4 | QR codes |
| JSZip | 3.10.2 | ZIP import and export |
| canvas-confetti | 1.9.4 | Celebration effect |
| socket.io-client | 4.8.4 | Live updates |

## Animation, 3D and images

| Package | Version | Used for |
|---|---|---|
| GSAP | 3.15.1 | Scroll and timeline animation |
| Framer Motion | 15.0.4 | React transitions |
| Three.js | 0.188.0 | 3D scenes |
| sharp | 0.35.6 | Image processing |

## PWA

`manifest.json`, a service worker and Web Push notifications.

## Multi-language

No i18n library: one content file per language and tests that catch missing translations.
