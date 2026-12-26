**🇬🇧 English** | [🇮🇹 Italiano](README.it.md) | [🇪🇸 Español](README.es.md) | [🇫🇷 Français](README.fr.md) | [🇩🇪 Deutsch](README.de.md)

# ★ Master

![Master: tracks in, stereo mix out](docs/screenshot-master-en.png)

![Master demo: name and tracks, volume and pan, listen, export — step by step](docs/demo-master-en.gif)

Web app, your **local multitrack mixer**: stack voice, bed and effects, set volume and pan per track, mute/solo, watch the spectrum meter, render a stereo 16-bit WAV mix. All processing runs on your device. Runs on **Mac, PC, iOS and Android**. ★ BoduareLabs ©.

## Features

- 🎚️ Unlimited tracks: volume + pan each, mute/solo, single-take preview
- 📊 Live spectrum meter, master volume, synced multi-track playback
- 💿 Offline-rendered stereo WAV mix export, settings saved per mix, CSV, search
- 🌐 5 UI languages, zero dependencies, installable, 100% offline

## Quick start

```bash
git clone https://github.com/xil686344-cpu/BoduareLabs-NEW-Master.git
cd BoduareLabs-NEW-Master
```

1. Open `index.html` (or `python3 server.py`).
2. + Mixer: name it, add tracks, set volumes.
3. ▶ Mix, Export mix WAV.

## Privacy

Everything stays on your device (localStorage for settings; audio is never uploaded or stored). Internal docs are in Italian.

## Monterey on Mac Pro 2013 (Trashcan): TIPS and WORKAROUNDS

Written for this Mac: **Mac Pro 2013 (MacPro6,1, Trashcan) — 6-core Xeon, 64 GB RAM, dual AMD FirePro D500 — running macOS Monterey (12.x)**, the last official macOS for this machine. Catalina is still supported: below are extra notes for Monterey.

- **Browser**: on Monterey use up-to-date Chrome or Firefox (Safari 16 is fine for basics; mic and dictation work best on Chrome). Everything runs locally: open `index.html` or run `python3 server.py 808X`, then http://localhost:808X.
- **Microphone**: grant it to the browser in System Settings → Privacy & Security; dictation uses the browser's built-in voice.
- **Installable and offline**: on iPhone/Android Share → Add to Home; on Mac/PC it works as an offline page. No account, no cloud.
- **WORKAROUND ports**: if the port is busy change it (`python3 server.py 8085`) or quit the other app — the Trashcan Pack uses 8081–8098.

## License

**MIT © 2026 BoduareLabs** — full text in [`LICENSE`](LICENSE).










<p align="center">BoduareLabs ©</p>

## Linea base di pensiero — metodo "Ruoli, non contenitori" (2026-12-26)
Vedi `METODO-LINEA-BASE.md` nella root di questa repo (testo completo, 8 fasi).
Attivala con: "applica la linea base" / "brainstorming vero" / "non e' il massimo".
Regola: classifica prima i vincoli (H hard / E engineering / C convenzionale / I ignoto), separa i ruoli dai contenitori, prototipo minimo con soglia scritta prima. Ogni "impossibile" va datato: "impossibile con [strumenti] al [data]".
