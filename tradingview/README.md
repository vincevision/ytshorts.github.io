# OpenChart Desktop App

Free TradingView desktop wrapper with live market data, drawing tools, favorite tools toolbar, timeframes (`1m`–`1M`), no volume bars, no background grid, and persistent per-pair notes.

## Clone & Run Locally

```bash
git clone https://github.com/vincevision/ytshorts.github.io.git
cd ytshorts.github.io/tradingview
npm install
npm start
```

## Build Installers

### Linux (`.deb`)
```bash
npm run build:linux
# Output: dist/openchart_1.0.0_amd64.deb
# Install: sudo dpkg -i dist/openchart_1.0.0_amd64.deb
```

### Windows (`.exe`)
```bash
npm run build:win
# Output: dist/OpenChart Setup 1.0.0.exe
```

### macOS (`.dmg`)
```bash
npm run build:mac
# Output: dist/OpenChart-1.0.0.dmg
```

## Automated Builds via GitHub Actions

Every push to `tradingview/` automatically runs **Build OpenChart Desktop Apps** in the **Actions** tab and uploads ready-to-download `.deb`, `.exe`, and `.dmg` installers as workflow artifacts.
