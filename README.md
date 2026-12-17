# StarFinder — Landing Page (`v0.4.2`)

Landing page immersiva **Scroll-Driven** in **Astro Dark Mode** per **StarFinder**, dispositivo hardware plug-and-play per il puntamento ottico assistito tramite plate-solving per telescopi Dobson e montature manuali.

Progettata in HTML5, CSS3 e Vanilla JS (`index.html`, `style.css`, `app.js`) senza framework né build step, compatibile con `file://`, GitHub Pages e Cloudflare Pages.

## Media Reali Integrati (`assets/`)
- `assets/orion-nebula.jpg` — Sfondo Hero sfumato, cielo ottico nel simulatore di plate-solving e slide 04.
- `assets/dobson-mounted.jpg` — Prodotto finito montato su telescopio Dobson (slide 01, poster video e offerta lancio `149,00 €`).
- `assets/exploded.jpg` — Vista esplosa CAD con resa blueprint aerospaziale (slide 02 e Bento card architettura modulare).
- `assets/app-night-vision.jpg` — Screenshot sul campo della Web App Night-Vision (slide 03 e Bento card Night-Vision).
- `assets/spot-9-16.mp4` — Spot ufficiale verticale 9:16 integrato nella Bento Grid (anteprima muted loop) e nel modale video con audio e controlli.
- `assets/spot-16-9.mp4` — Spot ufficiale widescreen 16:9 selezionabile direttamente nel modale video (`9:16` / `16:9`).
- `assets/spot-social-it.mp4` — Spot social in italiano per campagne Instagram/TikTok/YouTube Shorts.
- `assets/spot-social-en.mp4` — Spot social in inglese per campagne internazionali.

## Funzionalità & Esperienza Scroll-Driven
1. **Sticky Horizontal Scroll ("Come Funziona"):** 4 slide visuali con barra di avanzamento sincronizzata (`0% → 100%`) su desktop (`>= 768px`) e fallback verticale su mobile.
2. **Contatori Telemetrici Count-Up / Odometer:** `14.000+`, `< 2s`, `0`, `100%` con glow finale.
3. **Clip-Path & Staggered Scroll Reveal:** *Masked Text Reveal* su H1/H2 e `clip-path` + `scale` a cascata (`100ms`), protetti da `html.js-ready`.
4. **Hero Parallax, Scroll Scrubbing & Reading Bar:** Barra lettura fissa in alto, parallasse testo Hero, starfield 3D a 3 livelli e zoom-in simulatore.
5. **7 Lingue integrate (i18n):** `IT`, `EN`, `DE`, `FR`, `ES`, `PL`, `PT` con salvataggio in `localStorage`.
6. **Offerta Lancio & Modale Ordine FSM:** `199,00 € → 149,00 € (-25%)` con Macchina a Stati Finiti (`IDLE → VALIDATING → SUBMITTING → SUCCESS | ERROR`).

## Verifica automatica
```bash
node --check app.js
node tests/verify.mjs
```
