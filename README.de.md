[🇬🇧 English](README.md) | [🇮🇹 Italiano](README.it.md) | [🇪🇸 Español](README.es.md) | [🇫🇷 Français](README.fr.md) | **🇩🇪 Deutsch**

# ★ Master

![Master: Spuren rein, Stereo-Mix raus](docs/screenshot-master-de.png)

![Master-Demo: Name und Spuren, Lautstärke und Pan, anhören, exportieren — Schritt für Schritt](docs/demo-master-de.gif)

Web-App, dein **lokaler Multitrack-Mixer**: Stimme, Bett und Effekte stapeln, Lautstärke und Pan pro Spur, Mute/Solo, Live-Spektrum, Stereo-16-bit-WAV-Mix rendern. Alles läuft auf deinem Gerät. Läuft auf **Mac, PC, iOS und Android**. ★ BoduareLabs ©.

## Funktionen

- 🎚️ Unbegrenzt Spuren: Lautstärke + Pan je Spur, Mute/Solo, Einzelprobe
- 📊 Live-Spektrum, Master-Lautstärke, synchroner Start
- 💿 Offline-gerenderter Stereo-WAV-Mix, Einstellungen pro Mix, CSV, Suche
- 🌐 5 UI-Sprachen, keine Abhängigkeiten, installierbar, 100 % offline

## Schnellstart

```bash
git clone https://github.com/xil686344-cpu/BoduareLabs-NEW-Master.git
cd BoduareLabs-NEW-Master
```

1. Öffne `index.html` (oder `python3 server.py`).
2. + Mixer: benennen, Spuren hinzufügen, Lautstärken regeln.
3. ▶ Mix, Mix als WAV exportieren.

## Datenschutz

Alles bleibt auf deinem Gerät (localStorage für Einstellungen; Audio wird nie hochgeladen oder gespeichert). Die interne Dokumentation ist auf Italienisch.

## Monterey auf Mac Pro 2013 (Trashcan): TIPPS und WORKAROUNDS

Gedacht für diesen Mac: **Mac Pro 2013 (MacPro6,1, Trashcan) — 6-Kern-Xeon, 64 GB RAM, doppelte AMD FirePro D500 — mit macOS Monterey (12.x)**, dem letzten offiziellen macOS für dieses Gerät. Catalina wird weiterhin unterstützt: unten zusätzliche Hinweise für Monterey.

- **Browser**: Auf Monterey aktuelles Chrome oder Firefox (Safari 16 reicht für Basics; Mikro und Diktat laufen auf Chrome am besten). Alles läuft lokal: `index.html` öffnen oder `python3 server.py 808X`, dann http://localhost:808X.
- **Mikrofon**: Im Browser in Systemeinstellungen → Datenschutz & Sicherheit erlauben; Diktat nutzt die Browser-Stimme.
- **Installierbar und offline**: Auf iPhone/Android Teilen → Zum Home-Bildschirm; auf Mac/PC als Offline-Seite. Kein Konto, keine Cloud.
- **WORKAROUND Ports**: Falls der Port belegt ist, ändern (`python3 server.py 8085`) oder die andere App schließen — der Trashcan Pack nutzt 8081–8098.

## Lizenz

**MIT © 2026 BoduareLabs** — vollständiger Text in [`LICENSE`](LICENSE).










<p align="center">BoduareLabs ©</p>
