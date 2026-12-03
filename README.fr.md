[🇬🇧 English](README.md) | [🇮🇹 Italiano](README.it.md) | [🇪🇸 Español](README.es.md) | **🇫🇷 Français** | [🇩🇪 Deutsch](README.de.md)

# ★ Master

![Master : pistes dedans, mix stéréo dehors](docs/screenshot-master-fr.png)

![Démo Master : nom et pistes, volume et pan, écoutez, exportez — pas à pas](docs/demo-master-fr.gif)

Web app, votre **mixeur multipiste local** : empilez voix, fond et effets, volume et pan par piste, muet/solo, spectre en direct, rendu d’un mix stéréo WAV 16-bit. Tout tourne sur votre appareil. Fonctionne sur **Mac, PC, iOS et Android**. ★ BoduareLabs ©.

## Fonctionnalités

- 🎚️ Pistes illimitées : volume + pan chacune, muet/solo, essai isolé
- 📊 Spectre en direct, volume master, lecture synchronisée
- 💿 Mix stéréo WAV rendu hors-ligne, réglages par mix, CSV, recherche
- 🌐 5 langues d’interface, zéro dépendance, installable, 100 % hors ligne

## Démarrage rapide

```bash
git clone https://github.com/xil686344-cpu/BoduareLabs-NEW-Master.git
cd BoduareLabs-NEW-Master
```

1. Ouvrez `index.html` (ou `python3 server.py`).
2. + Mixeur : nommez, ajoutez des pistes, réglez les volumes.
3. ▶ Mix, Exportez le mix WAV.

## Confidentialité

Tout reste sur votre appareil (localStorage pour les réglages ; l’audio n’est ni envoyé ni stocké). La documentation interne est en italien.

## Monterey sur Mac Pro 2013 (Trashcan) : TIPS et SOLUTIONS

Pensé pour ce Mac : **Mac Pro 2013 (MacPro6,1, Trashcan) — Xeon 6 cœurs, 64 Go de RAM, double AMD FirePro D500 — sous macOS Monterey (12.x)**, le dernier macOS officiel pour cette machine. Catalina reste pris en charge : ci-dessous des notes pour Monterey.

- **Navigateur** : sur Monterey, Chrome ou Firefox à jour (Safari 16 suffit pour la base ; micro et dictée marchent mieux sur Chrome). Tout tourne en local : ouvre `index.html` ou `python3 server.py 808X`, puis http://localhost:808X.
- **Micro** : autorise-le pour le navigateur dans Réglages Système → Confidentialité et Sécurité ; la dictée utilise la voix intégrée du navigateur.
- **Installable et hors-ligne** : sur iPhone/Android Partager → Ajouter à l'accueil ; sur Mac/PC, page hors-ligne. Sans compte, sans cloud.
- **WORKAROUND ports** : si le port est pris, change-le (`python3 server.py 8085`) ou quitte l'autre app — le Trashcan Pack utilise 8081–8098.

## Licence

**MIT © 2026 BoduareLabs** — texte complet dans [`LICENSE`](LICENSE).










<p align="center">BoduareLabs ©</p>
