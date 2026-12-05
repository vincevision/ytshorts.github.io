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

# Offline Documentary & Shorts Studio

`index.html` is the entire application: open it directly in desktop Chrome, online or offline. It uses Canvas 2D, Web Audio, and MediaRecorder; no libraries, API keys, network services, or external assets are needed.

## Inside Fort Knox documentary

The page opens to an eight-minute, 1920 × 1080 documentary with nine chapters, generated illustrations, captions, music and effects. The graphics are conceptual illustrations, not actual vault footage or a floor plan. Use **Short Studio** in the header to return to the five existing cartoon episodes.

- Preview, scrub, restart, or click a chapter to jump to it.
- Upload one continuous voiceover. It starts at the beginning of the film and is levelled without changing its timing. Music and voiceover levels can be adjusted independently.
- Change the chapter start times in seconds and apply them, or edit the complete scene JSON. The first chapter begins at zero; later starts must increase and be earlier than the total duration. `shotDuration` must be 3–5 seconds. Captions follow the scene JSON; they are not automatically transcribed from the audio.
- Render a selected chapter or the full film. A chapter export uses the corresponding segment of the uploaded full-length voiceover. Rendering is in real time, so keep the tab visible and the computer awake. Eight minutes of video takes about eight minutes to render and can use substantial memory and disk space.
- The app probes MP4 first and falls back to WebM if the probe fails; it also checks the final recorded picture for black or static frames. Some browsers cannot record all formats. Use the **Test export, sync & text fit** button for a short diagnostic; it reports an inconclusive sync check rather than treating one as a pass.

Edits and uploads are held locally in the current page session. Copy the scene JSON elsewhere if you want to preserve your edits after reloading; uploaded audio must be selected again.

## Cartoon Shorts

The existing Short Studio retains Episodes 1–5, its portrait and landscape modes, scene editing, voiceovers and render controls. In Short Studio, the button in the lower-right corner returns to the documentary workspace.

## Leo: He Found $2 Million on the Last Train

The long-form workspace adds a 5:20, 16:9 Leo story without replacing the Shorts or Fort Knox. Open it from either workspace, or visit the site with `?episode=last-train`. It includes the scripted narration, animated jointed characters, procedural music and effects, nine selectable scenes, scene-duration controls and a continuous voiceover upload. Uploaded narration replaces the built-in narrator; the boss's dialogue remains. The captions are scripted rather than transcribed from uploaded audio. Scene durations shift later scenes, and the built-in narration moves with its scene; uploaded audio stays aligned to the full timeline.

Preview a selected scene on its own or render it individually. Full and scene exports run at 30 fps in real time, and a short test checks text fit, motion, video and A/V sync. Keep the tab visible and inspect the downloaded result before sharing. Edits and uploads are session-only.
