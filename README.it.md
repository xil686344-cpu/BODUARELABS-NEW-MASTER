[🇬🇧 English](README.md) | **🇮🇹 Italiano** | [🇪🇸 Español](README.es.md) | [🇫🇷 Français](README.fr.md) | [🇩🇪 Deutsch](README.de.md)

# ★ Master

![Master: tracce dentro, mix stereo fuori](docs/screenshot-master-it.png)

![Demo Master: nome e tracce, volume e pan, ascolta, esporta — passo passo](docs/demo-master-it.gif)

Web app, il tuo **mixer multitraccia locale**: impila voce, base ed effetti, volume e pan per traccia, mute/solo, spettro live, render di un mix stereo WAV 16-bit. Tutto gira sul tuo dispositivo. Gira su **Mac, PC, iOS e Android**. ★ BoduareLabs ©.

## Funzioni

- 🎚️ Tracce illimitate: volume + pan ciascuna, mute/solo, prova singola
- 📊 Spettro live, volume master, play sincronizzato
- 💿 Export mix stereo WAV renderizzato offline, impostazioni salvate per mix, CSV, ricerca
- 🌐 5 lingue interfaccia, zero dipendenze, installabile, 100% offline

## Avvio rapido

```bash
git clone https://github.com/xil686344-cpu/BoduareLabs-NEW-Master.git
cd BoduareLabs-NEW-Master
```

1. Apri `index.html` (oppure `python3 server.py`).
2. + Mixer: nome, aggiungi tracce, regola i volumi.
3. ▶ Mix, Esporta mix WAV.

## Privacy

Tutto resta sul tuo dispositivo (localStorage per le impostazioni; l'audio non viene mai caricato né salvato).

## Monterey su Mac Pro 2013 (Trashcan): TIPS e WORKAROUND

Pensato per questo Mac: **Mac Pro 2013 (MacPro6,1, Trashcan) — Xeon 6-core, 64 GB di RAM, doppia AMD FirePro D500 — con macOS Monterey (12.x)**, l'ultimo macOS ufficiale per questa macchina. Catalina resta supportata: sotto trovi note aggiuntive per Monterey.

- **Browser**: su Monterey usa Chrome o Firefox aggiornati (Safari 16 va bene per le funzioni base; microfono e dettatura funzionano meglio su Chrome). Tutto gira in locale: apri `index.html` oppure `python3 server.py 808X` e vai su http://localhost:808X.
- **Microfono**: concedilo al browser in Impostazioni di Sistema → Privacy e Sicurezza; la dettatura usa la voce integrata del browser.
- **Installabile e offline**: su iPhone/Android Condividi → Aggiungi a Home; su Mac/PC funziona come pagina offline. Nessun account, nessun cloud.
- **WORKAROUND porte**: se la porta è occupata cambiala (`python3 server.py 8085`) o chiudi l'altra app — il Trashcan Pack usa 8081–8098.

## Licenza

**MIT © 2026 BoduareLabs** — testo completo in [`LICENSE`](LICENSE).










<p align="center">BoduareLabs ©</p>
