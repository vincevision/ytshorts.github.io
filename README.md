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

Open the long-form workspace from either studio or visit `?episode=last-train`. The supplied script is included as one continuous narration file; upload one complete audio file to replace it. The timeline targets the decoded narration duration plus one second. The app trims excess trailing WebM packets after recording; packet rounding can cause a small timing difference. The source is started once per full playback or render, and scene changes do not restart it.

- While the narration plays, use **Tap to mark next scene** to set each scene's start. The remaining starts are spread over the time left. You can also edit starts manually; the first start is zero and all later starts must be increasing and earlier than the end of the audio.
- The supplied script is shown as captions on the audio clock. Caption timing is estimated within each scene, not automatically transcribed from your uploaded recording. Use the scene marks to adjust it.
- Full export is real-time 1920 × 1080 WebM at 30 fps. It begins after the narration is decoded. Music stays low under the voice. Keep the tab visible; if it is hidden during recording the app warns you.
- The short diagnostic tests picture motion, caption fit and A/V sync. A full render separately compares decoded recorded audio to the narration from beginning through its final audible section when the browser can decode it; the app reports if that comparison is unavailable or inconclusive.

Edits and uploads are session-only. Explicitly restarting playback begins the narration again; selecting or retiming scenes does not.

## The Deepest Hole

Open the 16:9 documentary from any studio or visit `?episode=deepest-hole`. The included narration is synthesized in sections and joined into **one continuous audio file**, not a single-take recording. You can upload a complete audio file instead. Full playback and exports start one narration source; chapter exports use the corresponding audio slice. The included timeline is about 4:26 including a one-second tail. To retain the full script, the final chapters begin earlier than the original 3:50 and 4:15 outline, and the last chapter is longer than 15 seconds. Timing and captions are estimates; use the chapter marks to align them with a replacement voiceover.

- Illustrations, sound effects and background audio are generated in the browser. Visuals are conceptual, not documentary footage.
- Edit the eight chapter starts and scene JSON, or mark chapter starts while the narration plays without restarting it. Shot duration must be 3–5 seconds. Uploads and changes stay in the page session.
- The diagnostic checks a short WebM for picture motion and A/V synchronization. Full and chapter exports are recorded in real time; keep the tab visible and the device awake. The full export checks narration through its end when decoding permits and checks the finished picture. Very short chapter selections may not contain enough visual motion to pass the picture check.
