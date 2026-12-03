[🇬🇧 English](README.md) | [🇮🇹 Italiano](README.it.md) | **🇪🇸 Español** | [🇫🇷 Français](README.fr.md) | [🇩🇪 Deutsch](README.de.md)

# ★ Master

![Master: pistas dentro, mezcla estéreo fuera](docs/screenshot-master-es.png)

![Demo Master: nombre y pistas, volumen y pan, escucha, exporta — paso a paso](docs/demo-master-es.gif)

Web app, tu **mezclador multipista local**: apila voz, base y efectos, volumen y pan por pista, mute/solo, espectro en vivo, render de mezcla estéreo WAV 16-bit. Todo corre en tu dispositivo. Funciona en **Mac, PC, iOS y Android**. ★ BoduareLabs ©.

## Funciones

- 🎚️ Pistas ilimitadas: volumen + pan cada una, mute/solo, prueba suelta
- 📊 Espectro en vivo, volumen master, reproducción sincronizada
- 💿 Mezcla estéreo WAV renderizada offline, ajustes por mezcla, CSV, búsqueda
- 🌐 5 idiomas de interfaz, cero dependencias, instalable, 100% sin conexión

## Inicio rápido

```bash
git clone https://github.com/xil686344-cpu/BoduareLabs-NEW-Master.git
cd BoduareLabs-NEW-Master
```

1. Abre `index.html` (o `python3 server.py`).
2. + Mezcla: nombre, añade pistas, ajusta volúmenes.
3. ▶ Mezcla, Exporta mezcla WAV.

## Privacidad

Todo queda en tu dispositivo (localStorage para ajustes; el audio nunca se sube ni se guarda). La documentación interna está en italiano.

## Monterey en Mac Pro 2013 (Trashcan): TIPS y SOLUCIONES

Pensado para este Mac: **Mac Pro 2013 (MacPro6,1, Trashcan) — Xeon de 6 núcleos, 64 GB de RAM, doble AMD FirePro D500 — con macOS Monterey (12.x)**, el último macOS oficial para esta máquina. Catalina sigue siendo compatible: abajo hay notas adicionales para Monterey.

- **Navegador**: en Monterey usa Chrome o Firefox actualizados (Safari 16 vale para lo básico; micrófono y dictado van mejor en Chrome). Todo corre en local: abre `index.html` o `python3 server.py 808X` y ve a http://localhost:808X.
- **Micrófono**: concédelo al navegador en Ajustes del Sistema → Privacidad y Seguridad; el dictado usa la voz integrada del navegador.
- **Instalable y offline**: en iPhone/Android Compartir → Añadir a inicio; en Mac/PC funciona como página offline. Sin cuenta, sin nube.
- **WORKAROUND puertos**: si el puerto está ocupado cámbialo (`python3 server.py 8085`) o cierra la otra app — el Trashcan Pack usa 8081–8098.

## Licencia

**MIT © 2026 BoduareLabs** — texto completo en [`LICENSE`](LICENSE).










<p align="center">BoduareLabs ©</p>
