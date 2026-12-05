# ytshorts.github.io

## OpenChart — Free TradingView Web & Desktop App

Live on GitHub Pages: **https://vincevision.github.io/ytshorts.github.io/tradingview/**

### Features
- Live real-time market data for **Forex**, **Gold**, **Crypto**, **Indices**, and **Stocks**
- Full TradingView **drawing tools** & **all timeframes** (`1m` – `1M`)
- Live **candle close countdown timer** in the top bar
- **Chart Settings (⚙)** to customize bullish/bearish candle colors and background (saved locally)
- No volume bars & no background grid
- Collapsible **Pairs** watchlist + auto-saved **per-pair Notes & Key Levels**

### Clone & Run Desktop App Locally
```bash
git clone https://github.com/vincevision/ytshorts.github.io.git
cd ytshorts.github.io/tradingview
npm install
npm start
```

### Build Desktop Installers
- **Linux (`.deb`)**: `npm run build:linux` → `dist/openchart_1.0.0_amd64.deb`
- **Windows (`.exe`)**: `npm run build:win` → `dist/OpenChart Setup 1.0.0.exe`
- **macOS (`.dmg`)**: `npm run build:mac` → `dist/OpenChart-1.0.0.dmg`

Pre-built installers are also generated automatically in the **Actions** tab (**Build OpenChart Desktop Apps**).

---

## Cartoon Short (`index.html`)

One self-contained `index.html` that animates a cartoon Short — no libraries, no
network, no build step. Open the file in Chrome and it runs offline.

## What it does

- **1080 × 1920** vertical preview by default, with an instant **1920 × 1080** toggle.
- **Preview / Restart / Render & Download.** Export records the canvas at 30 fps with the
  Web Audio soundtrack (MP4/H.264 when the browser's encoder behaves, WebM VP9/Opus
  otherwise — the encoder is probed and the file is verified before download).
- **Episode 1 – "Wrong Transfer"**, 35 s: phone buzzes with a $5,000 transfer, the landlord
  bangs on the door, an unknown caller says it was her brother's tuition, Leo sends it back,
  and the next morning his interviewer turns out to be the caller.
- **Scenes are data.** The JSON box holds the whole episode (backgrounds, camera moves,
  character keys, captions, events, end card). Duplicate a scene or paste a new episode;
  no code changes needed. *Reset* restores Episode 1.
- **Voiceover upload** is mixed into the export (with music ducking), and scene timings are
  editable in the scene list or directly in the JSON.

## Controls

| | |
|---|---|
| Space | play / pause |
| R | restart |
| ← / → | step 1 s |
| E | export |
| T | tests panel |

## Self-tests

The right-hand panel runs nine checks in the real browser: timeline bounds, caption fit in
both orientations, visual-change cadence, audio cue coverage, offline self-containment,
audio graph, recorded A/V sync probe, and a real 3.2 s export.

## Notes for export

Rendering happens in real time — keep the tab focused and visible until it finishes. Chrome's
MP4 encoder can be unreliable in some builds, so the app records a short probe first and falls
back to WebM automatically; the container can also be pinned in the Output panel.
