(() => {
  'use strict';

const APP_VERSION = 'v0.4.2';
const SUPPORTED_LANGS = Object.freeze(['it', 'en', 'de', 'fr', 'es', 'pl', 'pt']);
const DEFAULT_LANG = 'it';
const STORAGE_KEY = 'starfinder_lang';
const ORDER_ENDPOINT = ''; // Optional: set webhook/API endpoint URL

const DICTIONARY = {
  it: {
    'meta.title': 'StarFinder — Puntamento Ottico Assistito per Telescopi | Plate-Solving',
    'meta.description': 'Dispositivo hardware plug-and-play per il puntamento ottico assistito tramite plate-solving. Trova qualsiasi oggetto nel cielo profondo in meno di 2 secondi.',
    'a11y.skip': 'Vai al contenuto',
    'nav.why': 'Vantaggi',
    'nav.how': 'Come funziona',
    'nav.features': 'Specifiche',
    'nav.pricing': 'Offerta',
    'nav.faq': 'FAQ',
    'nav.langLabel': 'Lingua',
    'nav.cta': 'Ordina Ora',
    'nav.menuOpen': 'Apri menu',
    'hero.badge': 'HARDWARE PLUG & PLAY • PLATE-SOLVING OTTICO',
    'hero.title': 'Trova qualsiasi oggetto nel cielo profondo in meno di 2 secondi.',
    'hero.subtitle': 'StarFinder è l’unità ottica finita che si aggancia alla slitta del cercatore e trasforma qualsiasi telescopio Dobson o montatura manuale in un sistema Push-To ad altissima precisione.',
    'hero.ctaPrimary': 'Acquista a 149€',
    'hero.ctaSecondary': 'Guarda il Video Demo',
    'hero.promoNote': 'Promo Lancio -25% (199€ → 149€) • Nessuna app richiesta • 100% Offline',
    'sim.title': 'SIMULATORE PLATE-SOLVING LIVE',
    'sim.statusScanning': 'SCANSIONE CAMPO...',
    'sim.statusLocked': 'TARGET LOCKED',
    'sim.instruction': 'Clicca un bersaglio celeste per avviare la scansione ottica:',
    'sim.targetsAria': 'Bersagli celesti',
    'sim.m42': 'Nebulosa di Orione',
    'sim.m31': 'Galassia di Andromeda',
    'sim.m13': 'Ammasso di Ercole',
    'sim.logScanning': 'Analisi asterismi stellari...',
    'sim.logLocked': 'Solving plates... RA/DEC locked',
    'sim.hintMove': 'Segui le frecce sul telescopio',
    'sim.hintLocked': 'Bersaglio centrato nell’oculare!',
    'stats.catalog': 'Oggetti del catalogo stellare integrato',
    'stats.solve': 'Tempo medio di Plate-Solving',
    'stats.calib': 'Calibrazioni o allineamenti richiesti',
    'stats.offline': 'Offline, funziona ovunque senza Internet',
    'problem.eyebrow': 'PERCHÉ STARFINDER',
    'problem.title': 'Dimentica lo star-hopping al buio',
    'problem.subtitle': 'Passa meno tempo a cercare stelle di riferimento e più tempo ad osservare galassie, nebulose e ammassi.',
    'problem.c1.tag': 'Basta ricerche alla cieca',
    'problem.c1.title': 'Addio star-hopping frustrante',
    'problem.c1.desc': 'Niente più atlanti capovolti o cercatori scomodi. StarFinder fotografa il campo stellare e calcola la posizione esatta del tubo ottico in tempo reale.',
    'problem.c2.tag': 'Zero encoder',
    'problem.c2.title': 'Nessun allineamento a 3 stelle',
    'problem.c2.desc': 'Nessun livellamento critico o cablaggio sulla montatura. Accendi l’unità, punta una qualsiasi area di cielo e il solver si aggancia da solo.',
    'problem.c3.tag': 'Web App integrata',
    'problem.c3.title': 'Wi-Fi diretto, zero app',
    'problem.c3.desc': 'Collegati all’hotspot Wi-Fi di StarFinder e apri il browser dello smartphone. Funziona su iOS e Android senza installare nulla.',
    'how.eyebrow': 'FLUSSO OPERATIVO',
    'how.title': 'Dal montaggio al cielo profondo',
    'how.progressLabel': 'AVANZAMENTO SEQUENZA',
    'how.s1.tag': 'MECCANICA',
    'how.s1.title': 'Aggancia sulla slitta standard',
    'how.s1.desc': 'Inserisci StarFinder nella basetta cercatore Vixen/Synta del tuo telescopio e stringi la vite di fermo.',
    'how.s2.tag': 'CONNETTIVITÀ',
    'how.s2.title': 'Connetti al Wi-Fi diretto',
    'how.s2.desc': 'Accendi il dispositivo e collega il telefono alla rete Wi-Fi creata da StarFinder: nessuna connessione Internet necessaria.',
    'how.s3.tag': 'GUIDA PUSH-TO',
    'how.s3.title': 'Punta seguendo le frecce',
    'how.s3.desc': 'Scegli un oggetto dal catalogo integrato (Messier, NGC, IC) e muovi il tubo seguendo le frecce fino al Target Locked.',
    'how.s4.tag': 'OSSERVAZIONE',
    'how.s4.title': 'Osserva il profondo cielo',
    'how.s4.desc': 'Guarda nell’oculare: galassie, nebulose e ammassi globulari perfettamente centrati, preservando la visione notturna.',
    'features.eyebrow': 'SPECIFICHE & MICRO-INGEGNERIA',
    'features.title': 'Hardware nato per le notti d’osservazione',
    'features.subtitle': 'Ottica luminosa, solver locale ultra-rapido e interfaccia studiata per proteggere l’adattamento al buio.',
    'features.b1.badge': 'PLATE-SOLVING RADAR',
    'features.b1.title': 'Riconoscimento stellare in meno di 2 secondi',
    'features.b1.desc': 'Sensore CMOS monocromatico ad alta sensibilità abbinato a obiettivo f/1.4 e indice stellare offline da oltre 14.000 oggetti.',
    'features.b2.badge': 'NIGHT-VISION UI',
    'features.b2.toggle': 'Testa UI Rossa',
    'features.b2.title': 'Modalità Night-Vision nativa',
    'features.b2.desc': 'Interfaccia rossa profonda (650nm) per preservare la rodopsina e non abbagliare mai gli occhi al telescopio.',
    'features.spot.badge': 'VIDEO SPOT 9:16',
    'features.spot.title': 'StarFinder in azione sotto il cielo',
    'features.spot.desc': 'Guarda lo spot ufficiale: dal montaggio sul Dobson al puntamento assistito su smartphone.',
    'features.spot.cta': 'Apri Video con Audio',
    'features.exploded.badge': 'ARCHITETTURA MODULARE CAD',
    'features.exploded.title': 'Design meccanico compatto e sigillato',
    'features.exploded.desc': 'Torretta ottica dedicata, chassis anti-condensa IP54 e slitta universale Vixen/Synta integrata nella base inferiore.',
    'features.b3.badge': '100% OFFLINE',
    'features.b3.title': 'Hotspot Wi-Fi autonomo',
    'features.b3.desc': 'Nessuna rete cellulare richiesta in alta montagna. Aggiornamenti firmware OTA direttamente dal browser.',
    'features.b4.badge': 'UNIVERSAL FIT',
    'features.b4.title': 'Slitta standard Vixen / Synta',
    'features.b4.desc': 'Compatibile con Dobson, rifrattori e Schmidt-Cassegrain, più filetto fotografico 1/4"-20.',
    'features.b5.badge': 'FIELD READY',
    'features.b5.title': 'USB-C 8h • Protezione IP54 (-10°C)',
    'features.b5.desc': 'Batteria integrata da 8 ore + alimentazione esterna USB-C e scocca sigillata anti-condensa.',
    'pricing.eyebrow': 'OFFERTA LANCIO ESCLUSIVA',
    'pricing.title': 'StarFinder Plug & Play Edition',
    'pricing.subtitle': 'Dispositivo hardware finito, calibrato in fabbrica e pronto per la tua prima notte di osservazione.',
    'pricing.badge': '-25% PROMO LANCIO',
    'pricing.shipping': 'Spedizione tracciata 48/72h • Garanzia 24 mesi • Reso 30 giorni',
    'pricing.includesTitle': 'Dotazione completa inclusa nella confezione:',
    'pricing.item1': 'Unità hardware StarFinder calibrata (ottica f/1.4 + CMOS)',
    'pricing.item2': 'Attacco integrato a coda di rondine standard Vixen / Synta',
    'pricing.item3': 'Cavo USB-C intrecciato resistente alle basse temperature',
    'pricing.item4': 'Custodia rigida imbottita anti-umidità da trasporto',
    'pricing.item5': 'Database offline Messier/NGC/IC + aggiornamenti firmware OTA',
    'pricing.cta': 'Ordina StarFinder a 149€',
    'faq.eyebrow': 'DOMANDE FREQUENTI',
    'faq.title': 'Tutto quello che devi sapere',
    'faq.q1': 'Funziona su qualsiasi telescopio Dobson o montatura manuale?',
    'faq.a1': 'Sì. StarFinder si inserisce nella normale slitta cercatore Vixen/Synta senza collegamenti elettrici o encoder sulla montatura.',
    'faq.q2': 'Serve Internet sul campo per il plate-solving?',
    'faq.a2': 'No. Tutto il motore di plate-solving e i cataloghi stellari sono residenti sul dispositivo. Genera il proprio Wi-Fi locale 100% offline.',
    'faq.q3': 'Devo installare un’app su iOS o Android?',
    'faq.a3': 'Nessuna app da scaricare. Ti connetti al Wi-Fi di StarFinder e usi qualsiasi browser mobile con interfaccia Night-Vision rossa inclusa.',
    'faq.q4': 'Come funziona la garanzia e il reso?',
    'faq.a4': 'Ogni unità include 24 mesi di garanzia hardware ufficiale e 30 giorni di reso gratuito soddisfatti o rimborsati.',
    'footer.copy': '© 2026 StarFinder Optics. Tutti i diritti riservati.',
    'modal.close': 'Chiudi',
    'modal.order.title': 'Ordina StarFinder — Promo Lancio',
    'modal.order.subtitle': 'Blocco prezzo promozionale 149,00 € (-25%). Compila i dati per confermare la prenotazione.',
    'modal.order.name': 'Nome e Cognome',
    'modal.order.namePh': 'Es. Marco Rossi',
    'modal.order.email': 'Email',
    'modal.order.emailPh': 'nome@esempio.it',
    'modal.order.scope': 'Telescopio (opzionale)',
    'modal.order.scopePh': 'Es. Dobson 250/1200, Rifrattore 80ED',
    'modal.order.notes': 'Note spedizione / richieste',
    'modal.order.notesPh': 'Eventuali dettagli aggiuntivi...',
    'modal.order.submit': 'Conferma Ordine a 149€',
    'modal.order.submitting': 'Invio ordine in corso...',
    'modal.order.retry': 'Riprova',
    'modal.order.successTitle': 'Ordine registrato!',
    'modal.order.successDesc': 'Abbiamo ricevuto la tua prenotazione al prezzo lancio di 149,00 €. Controlla la tua email per il riepilogo.',
    'modal.order.refLabel': 'Riferimento:',
    'modal.order.errValidation': 'Inserisci un nome valido (almeno 2 caratteri) e un indirizzo email corretto.',
    'modal.order.errOffline': 'Connessione assente. Controlla Internet e premi Riprova.',
    'modal.order.errServer': 'Errore temporaneo del server. Premi Riprova tra qualche istante.',
    'modal.demo.title': 'Video Demo — StarFinder sul Campo',
    'modal.demo.subtitle': 'Anteprima interattiva della sequenza di plate-solving su telescopio Dobson.',
    'modal.demo.s1': '01. Acquisizione stellare 400ms',
    'modal.demo.s2': '02. Plate-solving locale (1.2s)',
    'modal.demo.s3': '03. Target Locked su M42 Orione'
  },

  en: {
    'meta.title': 'StarFinder — Optical Plate-Solving Push-To System for Telescopes',
    'meta.description': 'Plug-and-play optical plate-solving hardware unit for telescopes. Find any deep-sky object in under 2 seconds.',
    'a11y.skip': 'Skip to content',
    'nav.why': 'Benefits',
    'nav.how': 'How it works',
    'nav.features': 'Specs',
    'nav.pricing': 'Offer',
    'nav.faq': 'FAQ',
    'nav.langLabel': 'Language',
    'nav.cta': 'Order Now',
    'nav.menuOpen': 'Open menu',
    'hero.badge': 'PLUG & PLAY HARDWARE • OPTICAL PLATE-SOLVING',
    'hero.title': 'Find any deep-sky object in under 2 seconds.',
    'hero.subtitle': 'StarFinder is the standalone optical unit that mounts on your finder shoe and turns any Dobsonian or manual telescope into a high-precision Push-To system.',
    'hero.ctaPrimary': 'Buy for 149€',
    'hero.ctaSecondary': 'Watch Video Demo',
    'hero.promoNote': 'Launch Promo -25% (199€ → 149€) • No app required • 100% Offline',
    'sim.title': 'LIVE PLATE-SOLVING SIMULATOR',
    'sim.statusScanning': 'SCANNING SKY...',
    'sim.statusLocked': 'TARGET LOCKED',
    'sim.instruction': 'Click a celestial target to trigger optical plate-solving:',
    'sim.targetsAria': 'Celestial targets',
    'sim.m42': 'Orion Nebula',
    'sim.m31': 'Andromeda Galaxy',
    'sim.m13': 'Hercules Cluster',
    'sim.logScanning': 'Matching star asterisms...',
    'sim.logLocked': 'Solving plates... RA/DEC locked',
    'sim.hintMove': 'Follow the arrows on your scope',
    'sim.hintLocked': 'Target centered in eyepiece!',
    'stats.catalog': 'Integrated star catalog objects',
    'stats.solve': 'Average Plate-Solving time',
    'stats.calib': 'Calibrations or alignments required',
    'stats.offline': 'Offline, works anywhere without Internet',
    'problem.eyebrow': 'WHY STARFINDER',
    'problem.title': 'Forget frustrating star-hopping in the dark',
    'problem.subtitle': 'Spend less time hunting reference stars and more time observing galaxies, nebulae, and clusters.',
    'problem.c1.tag': 'No blind hunting',
    'problem.c1.title': 'End frustrating star-hopping',
    'problem.c1.desc': 'No more upside-down paper charts or cramped finders. StarFinder captures the star field and computes exact tube pointing in real time.',
    'problem.c2.tag': 'Zero encoders',
    'problem.c2.title': 'No 3-star alignment',
    'problem.c2.desc': 'No critical leveling or mount wiring. Power it on, aim at any patch of sky, and the solver locks on automatically.',
    'problem.c3.tag': 'Built-in Web App',
    'problem.c3.title': 'Direct Wi-Fi, zero apps',
    'problem.c3.desc': 'Join StarFinder’s Wi-Fi hotspot and open your phone browser. Works on iOS and Android with nothing to install.',
    'how.eyebrow': 'WORKFLOW',
    'how.title': 'From mount to deep sky',
    'how.progressLabel': 'SEQUENCE PROGRESS',
    'how.s1.tag': 'MECHANICS',
    'how.s1.title': 'Snap onto standard finder shoe',
    'how.s1.desc': 'Slide StarFinder into your telescope’s Vixen/Synta finder base and tighten the thumbscrew.',
    'how.s2.tag': 'CONNECTIVITY',
    'how.s2.title': 'Connect to direct Wi-Fi',
    'how.s2.desc': 'Power on the unit and join the local Wi-Fi network created by StarFinder—no internet required.',
    'how.s3.tag': 'PUSH-TO GUIDANCE',
    'how.s3.title': 'Aim following the arrows',
    'how.s3.desc': 'Pick a target from the onboard Messier/NGC/IC catalog and follow the screen arrows until Target Locked.',
    'how.s4.tag': 'OBSERVATION',
    'how.s4.title': 'Observe the deep sky',
    'how.s4.desc': 'Look through the eyepiece: galaxies, nebulae, and globular clusters centered while preserving night vision.',
    'features.eyebrow': 'SPECS & MICRO-ENGINEERING',
    'features.title': 'Hardware built for observing nights',
    'features.subtitle': 'Fast optics, ultra-quick local solver, and an interface crafted to protect dark adaptation.',
    'features.b1.badge': 'PLATE-SOLVING RADAR',
    'features.b1.title': 'Star recognition in under 2 seconds',
    'features.b1.desc': 'High-sensitivity monochrome CMOS sensor paired with an f/1.4 lens and 14,000+ object offline star index.',
    'features.b2.badge': 'NIGHT-VISION UI',
    'features.b2.toggle': 'Test Red UI',
    'features.b2.title': 'Native Night-Vision mode',
    'features.b2.desc': 'Deep 650nm red interface to preserve rhodopsin and never dazzle your eyes at the eyepiece.',
    'features.spot.badge': '9:16 SPOT VIDEO',
    'features.spot.title': 'StarFinder in action under the stars',
    'features.spot.desc': 'Watch the official spot: from Dobsonian mounting to live smartphone Push-To guidance.',
    'features.spot.cta': 'Watch with Audio',
    'features.exploded.badge': 'MODULAR CAD ARCHITECTURE',
    'features.exploded.title': 'Compact, weather-sealed mechanical design',
    'features.exploded.desc': 'Dedicated optical turret, IP54 dew-resistant chassis, and integrated Vixen/Synta dovetail base.',
    'features.b3.badge': '100% OFFLINE',
    'features.b3.title': 'Autonomous Wi-Fi hotspot',
    'features.b3.desc': 'No cellular signal needed on remote mountains. Over-the-air firmware updates right from the browser.',
    'features.b4.badge': 'UNIVERSAL FIT',
    'features.b4.title': 'Standard Vixen / Synta dovetail',
    'features.b4.desc': 'Fits Dobsonians, refractors, and SCTs, plus a 1/4"-20 photographic tripod thread.',
    'features.b5.badge': 'FIELD READY',
    'features.b5.title': 'USB-C 8h • IP54 Rated (-10°C)',
    'features.b5.desc': '8-hour internal battery plus external USB-C power and dew-sealed enclosure.',
    'pricing.eyebrow': 'EXCLUSIVE LAUNCH OFFER',
    'pricing.title': 'StarFinder Plug & Play Edition',
    'pricing.subtitle': 'Finished, factory-calibrated hardware unit ready for your very first clear night.',
    'pricing.badge': '-25% LAUNCH PROMO',
    'pricing.shipping': 'Tracked shipping 48/72h • 24-month warranty • 30-day returns',
    'pricing.includesTitle': 'Complete kit included in the box:',
    'pricing.item1': 'Factory-calibrated StarFinder hardware unit (f/1.4 + CMOS)',
    'pricing.item2': 'Integrated standard Vixen / Synta dovetail mount',
    'pricing.item3': 'Cold-weather braided USB-C power cable',
    'pricing.item4': 'Padded moisture-resistant hard carry case',
    'pricing.item5': 'Offline Messier/NGC/IC database + OTA firmware updates',
    'pricing.cta': 'Order StarFinder for 149€',
    'faq.eyebrow': 'FAQ',
    'faq.title': 'Everything you need to know',
    'faq.q1': 'Does it work on any Dobsonian or manual mount?',
    'faq.a1': 'Yes. StarFinder slides into any standard Vixen/Synta finder shoe with zero mount wiring or encoders.',
    'faq.q2': 'Do I need internet in the field for plate-solving?',
    'faq.a2': 'No. Both the plate-solving engine and star catalogs live onboard. It creates its own 100% offline Wi-Fi.',
    'faq.q3': 'Do I need to install an iOS or Android app?',
    'faq.a3': 'No app download needed. Join StarFinder’s Wi-Fi and use any mobile browser with built-in red Night-Vision UI.',
    'faq.q4': 'How do warranty and returns work?',
    'faq.a4': 'Every unit includes an official 24-month hardware warranty and a 30-day money-back return policy.',
    'footer.copy': '© 2026 StarFinder Optics. All rights reserved.',
    'modal.close': 'Close',
    'modal.order.title': 'Order StarFinder — Launch Promo',
    'modal.order.subtitle': 'Lock in the 149.00 € (-25%) launch price. Fill in your details to confirm your reservation.',
    'modal.order.name': 'Full Name',
    'modal.order.namePh': 'e.g. Alex Carter',
    'modal.order.email': 'Email',
    'modal.order.emailPh': 'name@example.com',
    'modal.order.scope': 'Telescope (optional)',
    'modal.order.scopePh': 'e.g. 10" Dobsonian, 80ED Refractor',
    'modal.order.notes': 'Shipping notes / requests',
    'modal.order.notesPh': 'Any additional details...',
    'modal.order.submit': 'Confirm Order at 149€',
    'modal.order.submitting': 'Submitting order...',
    'modal.order.retry': 'Retry',
    'modal.order.successTitle': 'Order registered!',
    'modal.order.successDesc': 'We received your reservation at the 149.00 € launch price. Check your email for the summary.',
    'modal.order.refLabel': 'Reference:',
    'modal.order.errValidation': 'Please enter a valid name (min 2 characters) and a valid email address.',
    'modal.order.errOffline': 'No internet connection. Check your network and press Retry.',
    'modal.order.errServer': 'Temporary server error. Please press Retry in a moment.',
    'modal.demo.title': 'Video Demo — StarFinder in the Field',
    'modal.demo.subtitle': 'Interactive preview of the plate-solving sequence on a Dobsonian telescope.',
    'modal.demo.s1': '01. 400ms star frame capture',
    'modal.demo.s2': '02. Local plate-solving (1.2s)',
    'modal.demo.s3': '03. Target Locked on M42 Orion'
  },

  de: {
    'meta.title': 'StarFinder — Optisches Plate-Solving Push-To-System für Teleskope',
    'meta.description': 'Plug-and-Play Plate-Solving-Hardware für Teleskope. Finden Sie jedes Deep-Sky-Objekt in unter 2 Sekunden.',
    'a11y.skip': 'Zum Inhalt springen',
    'nav.why': 'Vorteile',
    'nav.how': 'Funktion',
    'nav.features': 'Technik',
    'nav.pricing': 'Angebot',
    'nav.faq': 'FAQ',
    'nav.langLabel': 'Sprache',
    'nav.cta': 'Jetzt bestellen',
    'nav.menuOpen': 'Menü öffnen',
    'hero.badge': 'PLUG & PLAY HARDWARE • OPTISCHES PLATE-SOLVING',
    'hero.title': 'Finde jedes Deep-Sky-Objekt in unter 2 Sekunden.',
    'hero.subtitle': 'StarFinder wird einfach in den Sucherschuh geschoben und verwandelt jedes Dobson-Teleskop oder jede manuelle Montierung in ein hochpräzises Push-To-System.',
    'hero.ctaPrimary': 'Für 149€ kaufen',
    'hero.ctaSecondary': 'Demo-Video ansehen',
    'hero.promoNote': 'Launch-Rabatt -25% (199€ → 149€) • Keine App nötig • 100% Offline',
    'sim.title': 'LIVE PLATE-SOLVING SIMULATOR',
    'sim.statusScanning': 'SCANNE HIMMEL...',
    'sim.statusLocked': 'TARGET LOCKED',
    'sim.instruction': 'Klicken Sie ein Himmelsziel an, um den optischen Scan zu starten:',
    'sim.targetsAria': 'Himmelsziele',
    'sim.m42': 'Orionnebel',
    'sim.m31': 'Andromedagalaxie',
    'sim.m13': 'Herkuleshaufen',
    'sim.logScanning': 'Erkenne Sternmuster...',
    'sim.logLocked': 'Solving plates... RA/DEC locked',
    'sim.hintMove': 'Folgen Sie den Pfeilen am Teleskop',
    'sim.hintLocked': 'Ziel im Okular zentriert!',
    'stats.catalog': 'Integrierte Katalog-Objekte',
    'stats.solve': 'Durchschn. Plate-Solving-Zeit',
    'stats.calib': 'Kalibrierungen erforderlich',
    'stats.offline': 'Offline im Feld nutzbar',
    'problem.eyebrow': 'WARUM STARFINDER',
    'problem.title': 'Schluss mit frustrierendem Star-Hopping',
    'problem.subtitle': 'Mehr Zeit für Galaxien und Nebel, weniger Zeit mit Suchen im Dunkeln.',
    'problem.c1.tag': 'Kein Blindflug',
    'problem.c1.title': 'Nie wieder mühsames Star-Hopping',
    'problem.c1.desc': 'Keine umgedrehten Sternkarten mehr. StarFinder fotografiert das Sternfeld und berechnet die exakte Ausrichtung in Echtzeit.',
    'problem.c2.tag': 'Keine Encoder',
    'problem.c2.title': 'Kein 3-Sterne-Alignment',
    'problem.c2.desc': 'Keine Kabel oder Achsen-Encoder nötig. Einschalten, auf den Himmel richten und der Solver rastet automatisch ein.',
    'problem.c3.tag': 'Integrierte Web-App',
    'problem.c3.title': 'Direktes WLAN, ohne App',
    'problem.c3.desc': 'Mit dem StarFinder-WLAN verbinden und Browser öffnen. Läuft auf iOS und Android ohne Installation.',
    'how.eyebrow': 'ABLAUF',
    'how.title': 'Von der Montage zum Deep Sky',
    'how.progressLabel': 'SEQUENZ-FORTSCHRITT',
    'how.s1.tag': 'MECHANIK',
    'how.s1.title': 'In den Sucherschuh stecken',
    'how.s1.desc': 'StarFinder in die Standard-Vixen/Synta-Sucherbasis einsetzen und Rändelschraube festziehen.',
    'how.s2.tag': 'KONNEKTIVITÄT',
    'how.s2.title': 'Mit direktem WLAN verbinden',
    'how.s2.desc': 'Gerät einschalten und Smartphone mit dem lokalen WLAN verbinden – kein Internet erforderlich.',
    'how.s3.tag': 'PUSH-TO FÜHRUNG',
    'how.s3.title': 'Den Pfeilen folgen',
    'how.s3.desc': 'Objekt aus dem Messier/NGC/IC-Katalog wählen und den Pfeilen bis Target Locked folgen.',
    'how.s4.tag': 'BEOBACHTUNG',
    'how.s4.title': 'Deep Sky beobachten',
    'how.s4.desc': 'Blick ins Okular: Galaxien und Nebel exakt zentriert bei voller Dunkeladaption.',
    'features.eyebrow': 'TECHNIK & DETAILS',
    'features.title': 'Gebaut für kalte Beobachtungsnächte',
    'features.subtitle': 'Lichtstarke Optik, schneller Solver und Rotlicht-Oberfläche für volle Dunkeladaption.',
    'features.b1.badge': 'PLATE-SOLVING RADAR',
    'features.b1.title': 'Sternerkennung unter 2 Sekunden',
    'features.b1.desc': 'Empfindlicher Monochrom-CMOS-Sensor mit f/1.4-Objektiv und über 14.000 Offline-Objekten.',
    'features.b2.badge': 'NIGHT-VISION UI',
    'features.b2.toggle': 'Rotlicht testen',
    'features.b2.title': 'Nativer Night-Vision-Modus',
    'features.b2.desc': 'Tiefe 650nm-Rotlicht-UI schützt die Dunkeladaption Ihrer Augen.',
    'features.spot.badge': '9:16 SPOT-VIDEO',
    'features.spot.title': 'StarFinder unter dem Nachthimmel',
    'features.spot.desc': 'Sehen Sie den offiziellen Spot: von der Dobson-Montage bis zur Smartphone-Führung.',
    'features.spot.cta': 'Video mit Ton öffnen',
    'features.exploded.badge': 'MODULARE CAD-ARCHITEKTUR',
    'features.exploded.title': 'Kompaktes, versiegeltes Gehäuse',
    'features.exploded.desc': 'Eigener Optiktubus, IP54-Tau-Schutzgehäuse und integrierter Vixen/Synta-Sucherfuß.',
    'features.b3.badge': '100% OFFLINE',
    'features.b3.title': 'Autarker WLAN-Hotspot',
    'features.b3.desc': 'Kein Mobilfunk im Feld nötig. Firmware-Updates per Browser-OTA.',
    'features.b4.badge': 'UNIVERSAL FIT',
    'features.b4.title': 'Vixen / Synta Schwalbenschwanz',
    'features.b4.desc': 'Passt auf Dobsons, Refraktoren und SCs plus 1/4"-20 Fotogewinde.',
    'features.b5.badge': 'FIELD READY',
    'features.b5.title': 'USB-C 8h • IP54 Schutz (-10°C)',
    'features.b5.desc': '8 Stunden Akku plus USB-C Powerbank-Anschluss und taugeschütztes Gehäuse.',
    'pricing.eyebrow': 'EXKLUSIVES LAUNCH-ANGEBOT',
    'pricing.title': 'StarFinder Plug & Play Edition',
    'pricing.subtitle': 'Komplettes, ab Werk kalibriertes Hardware-Gerät für Ihre erste klare Nacht.',
    'pricing.badge': '-25% LAUNCH-RABATT',
    'pricing.shipping': 'Versand in 48/72h • 24 Monate Garantie • 30 Tage Rückgabe',
    'pricing.includesTitle': 'Kompletter Lieferumfang:',
    'pricing.item1': 'Kalibrierte StarFinder Hardware-Einheit (f/1.4 + CMOS)',
    'pricing.item2': 'Integrierter Vixen / Synta Sucherfuß',
    'pricing.item3': 'Kälteflexibles USB-C-Kabel',
    'pricing.item4': 'Gepolstertes, feuchtigkeitsfestes Hartschalen-Etui',
    'pricing.item5': 'Offline Messier/NGC/IC-Datenbank + OTA-Updates',
    'pricing.cta': 'StarFinder für 149€ bestellen',
    'faq.eyebrow': 'HÄUFIGE FRAGEN',
    'faq.title': 'Alles, was Sie wissen müssen',
    'faq.q1': 'Funktioniert es auf jedem Dobson oder manueller Montierung?',
    'faq.a1': 'Ja. StarFinder passt in jeden Standard-Vixen/Synta-Sucherschuh ohne Kabel oder Encoder.',
    'faq.q2': 'Braucht man Internet auf dem Feld?',
    'faq.a2': 'Nein. Solver und Sternkataloge laufen 100% offline über das eigene lokale WLAN.',
    'faq.q3': 'Muss ich eine App installieren?',
    'faq.a3': 'Nein. Einfach per Smartphone-Browser verbinden – inklusive Rotlicht-Modus.',
    'faq.q4': 'Wie funktionieren Garantie und Rückgabe?',
    'faq.a4': '24 Monate offizielle Hardware-Garantie und 30 Tage kostenloses Rückgaberecht.',
    'footer.copy': '© 2026 StarFinder Optics. Alle Rechte vorbehalten.',
    'modal.close': 'Schließen',
    'modal.order.title': 'StarFinder bestellen — Launch-Promo',
    'modal.order.subtitle': 'Sichern Sie sich den Launch-Preis von 149,00 € (-25%).',
    'modal.order.name': 'Vollständiger Name',
    'modal.order.namePh': 'z.B. Max Mustermann',
    'modal.order.email': 'E-Mail',
    'modal.order.emailPh': 'name@beispiel.de',
    'modal.order.scope': 'Teleskop (optional)',
    'modal.order.scopePh': 'z.B. 10" Dobson, 80ED Refraktor',
    'modal.order.notes': 'Hinweise zur Bestellung',
    'modal.order.notesPh': 'Zusätzliche Angaben...',
    'modal.order.submit': 'Bestellung für 149€ bestätigen',
    'modal.order.submitting': 'Bestellung wird gesendet...',
    'modal.order.retry': 'Erneut versuchen',
    'modal.order.successTitle': 'Bestellung registriert!',
    'modal.order.successDesc': 'Wir haben Ihre Reservierung zum Launch-Preis von 149,00 € erhalten.',
    'modal.order.refLabel': 'Referenz:',
    'modal.order.errValidation': 'Bitte gültigen Namen (min. 2 Zeichen) und E-Mail-Adresse eingeben.',
    'modal.order.errOffline': 'Keine Internetverbindung. Bitte prüfen und Erneut versuchen.',
    'modal.order.errServer': 'Temporärer Serverfehler. Bitte kurz warten und erneut versuchen.',
    'modal.demo.title': 'Video-Demo — StarFinder im Einsatz',
    'modal.demo.subtitle': 'Interaktive Vorschau des Plate-Solving-Ablaufs am Dobson.',
    'modal.demo.s1': '01. 400ms Sternaufnahme',
    'modal.demo.s2': '02. Lokales Plate-Solving (1.2s)',
    'modal.demo.s3': '03. Target Locked auf M42 Orion'
  },

  fr: {
    'meta.title': 'StarFinder — Pointage Optique Assisté par Plate-Solving',
    'meta.description': 'Boîtier matériel plug-and-play pour télescopes. Trouvez tout objet du ciel profond en moins de 2 secondes.',
    'a11y.skip': 'Aller au contenu',
    'nav.why': 'Avantages',
    'nav.how': 'Fonctionnement',
    'nav.features': 'Spécifications',
    'nav.pricing': 'Offre',
    'nav.faq': 'FAQ',
    'nav.langLabel': 'Langue',
    'nav.cta': 'Commander',
    'nav.menuOpen': 'Ouvrir le menu',
    'hero.badge': 'MATÉRIEL PLUG & PLAY • PLATE-SOLVING OPTIQUE',
    'hero.title': 'Trouvez tout objet du ciel profond en moins de 2 secondes.',
    'hero.subtitle': 'StarFinder se fixe sur le sabot de chercheur et transforme tout télescope Dobson ou monture manuelle en système Push-To de haute précision.',
    'hero.ctaPrimary': 'Acheter à 149€',
    'hero.ctaSecondary': 'Voir la Démo Vidéo',
    'hero.promoNote': 'Promo Lancement -25% (199€ → 149€) • Sans application • 100% Hors-ligne',
    'sim.title': 'SIMULATEUR PLATE-SOLVING LIVE',
    'sim.statusScanning': 'ANALYSE DU CIEL...',
    'sim.statusLocked': 'TARGET LOCKED',
    'sim.instruction': 'Cliquez sur une cible céleste pour lancer le scan optique :',
    'sim.targetsAria': 'Cibles célestes',
    'sim.m42': 'Nébuleuse d’Orion',
    'sim.m31': 'Galaxie d’Andromède',
    'sim.m13': 'Amas d’Hercule',
    'sim.logScanning': 'Reconnaissance des astérismes...',
    'sim.logLocked': 'Solving plates... RA/DEC locked',
    'sim.hintMove': 'Suivez les flèches sur le télescope',
    'sim.hintLocked': 'Cible centrée dans l’oculaire !',
    'stats.catalog': 'Objets du catalogue intégré',
    'stats.solve': 'Temps moyen de Plate-Solving',
    'stats.calib': 'Calibrations requises',
    'stats.offline': 'Hors-ligne partout sans Internet',
    'problem.eyebrow': 'POURQUOI STARFINDER',
    'problem.title': 'Oubliez le cheminement d’étoiles dans le noir',
    'problem.subtitle': 'Moins de temps à chercher, plus de temps à observer galaxies et nébuleuses.',
    'problem.c1.tag': 'Fini le tâtonnement',
    'problem.c1.title': 'Adieu le star-hopping frustrant',
    'problem.c1.desc': 'Plus de cartes papier inversées. StarFinder photographie le champ stellaire et calcule la position exacte en temps réel.',
    'problem.c2.tag': 'Zéro encodeur',
    'problem.c2.title': 'Aucun alignement sur 3 étoiles',
    'problem.c2.desc': 'Aucun câble ni mise à niveau critique. Allumez, pointez le ciel et le solveur se verrouille seul.',
    'problem.c3.tag': 'Web App intégrée',
    'problem.c3.title': 'Wi-Fi direct, zéro application',
    'problem.c3.desc': 'Connectez-vous au Wi-Fi StarFinder et ouvrez le navigateur sur iOS ou Android sans rien installer.',
    'how.eyebrow': 'MÉTHODE',
    'how.title': 'Du montage au ciel profond',
    'how.progressLabel': 'PROGRESSION SÉQUENCE',
    'how.s1.tag': 'MÉCANIQUE',
    'how.s1.title': 'Fixez sur le sabot standard',
    'how.s1.desc': 'Glissez StarFinder dans la base chercheur Vixen/Synta et serrez la vis.',
    'how.s2.tag': 'CONNECTIVITÉ',
    'how.s2.title': 'Connectez-vous au Wi-Fi direct',
    'how.s2.desc': 'Allumez l’appareil et rejoignez son réseau Wi-Fi local sans Internet.',
    'how.s3.tag': 'GUIDAGE PUSH-TO',
    'how.s3.title': 'Pointez selon les flèches',
    'how.s3.desc': 'Choisissez un objet Messier/NGC/IC et suivez les flèches jusqu’à Target Locked.',
    'how.s4.tag': 'OBSERVATION',
    'how.s4.title': 'Observez le ciel profond',
    'how.s4.desc': 'Regardez à l’oculaire : galaxies et nébuleuses centrées tout en préservant la vision nocturne.',
    'features.eyebrow': 'SPÉCIFICATIONS',
    'features.title': 'Conçu pour les nuits d’observation',
    'features.subtitle': 'Optique lumineuse, solveur rapide et interface rouge préservant la vision nocturne.',
    'features.b1.badge': 'PLATE-SOLVING RADAR',
    'features.b1.title': 'Reconnaissance en moins de 2 secondes',
    'features.b1.desc': 'Capteur CMOS monochrome sensible avec optique f/1.4 et catalogue hors-ligne de 14 000+ objets.',
    'features.b2.badge': 'NIGHT-VISION UI',
    'features.b2.toggle': 'Tester UI Rouge',
    'features.b2.title': 'Mode Vision Nocturne natif',
    'features.b2.desc': 'Interface rouge profond 650nm pour préserver votre adaptation à l’obscurité.',
    'features.spot.badge': 'VIDÉO SPOT 9:16',
    'features.spot.title': 'StarFinder en action sous les étoiles',
    'features.spot.desc': 'Découvrez le spot officiel : du montage sur Dobson au guidage smartphone en direct.',
    'features.spot.cta': 'Lire avec le son',
    'features.exploded.badge': 'ARCHITECTURE CAD MODULAIRE',
    'features.exploded.title': 'Design mécanique compact et étanche',
    'features.exploded.desc': 'Tourelle optique dédiée, châssis IP54 anti-rosée et queue d’aronde Vixen/Synta intégrée.',
    'features.b3.badge': '100% HORS-LIGNE',
    'features.b3.title': 'Hotspot Wi-Fi autonome',
    'features.b3.desc': 'Aucun réseau mobile requis en montagne. Mises à jour OTA via navigateur.',
    'features.b4.badge': 'COMPATIBILITÉ',
    'features.b4.title': 'Queue d’aronde Vixen / Synta',
    'features.b4.desc': 'Compatible Dobson, lunettes et Schmidt-Cassegrain + filetage 1/4"-20.',
    'features.b5.badge': 'TERRAIN',
    'features.b5.title': 'USB-C 8h • IP54 (-10°C)',
    'features.b5.desc': 'Batterie interne 8h + port USB-C et boîtier étanche contre la rosée.',
    'pricing.eyebrow': 'OFFRE DE LANCEMENT',
    'pricing.title': 'StarFinder Plug & Play Edition',
    'pricing.subtitle': 'Appareil matériel fini, calibré en usine et prêt dès la première nuit.',
    'pricing.badge': '-25% PROMO LANCEMENT',
    'pricing.shipping': 'Expédition 48/72h • Garantie 24 mois • Retour 30 jours',
    'pricing.includesTitle': 'Contenu complet du coffret :',
    'pricing.item1': 'Unité StarFinder calibrée (optique f/1.4 + CMOS)',
    'pricing.item2': 'Fixation intégrée Vixen / Synta',
    'pricing.item3': 'Câble USB-C tressé résistant au froid',
    'pricing.item4': 'Étui rigide rembourré anti-humidité',
    'pricing.item5': 'Base hors-ligne Messier/NGC/IC + mises à jour OTA',
    'pricing.cta': 'Commander StarFinder à 149€',
    'faq.eyebrow': 'QUESTIONS FRÉQUENTES',
    'faq.title': 'Tout ce qu’il faut savoir',
    'faq.q1': 'Fonctionne-t-il sur tout télescope Dobson ou manuel ?',
    'faq.a1': 'Oui. Il se glisse dans le sabot chercheur Vixen/Synta sans câblage ni encodeur.',
    'faq.q2': 'Faut-il Internet sur le terrain ?',
    'faq.a2': 'Non. Le moteur et les catalogues fonctionnent 100% hors-ligne via le Wi-Fi local.',
    'faq.q3': 'Dois-je installer une application ?',
    'faq.a3': 'Aucune application. Utilisez simplement votre navigateur mobile.',
    'faq.q4': 'Quelle est la garantie et politique de retour ?',
    'faq.a4': 'Garantie matérielle de 24 mois et retour gratuit sous 30 jours.',
    'footer.copy': '© 2026 StarFinder Optics. Tous droits réservés.',
    'modal.close': 'Fermer',
    'modal.order.title': 'Commander StarFinder — Offre Lancement',
    'modal.order.subtitle': 'Profitez du tarif lancement à 149,00 € (-25%).',
    'modal.order.name': 'Nom complet',
    'modal.order.namePh': 'ex. Camille Laurent',
    'modal.order.email': 'E-mail',
    'modal.order.emailPh': 'nom@exemple.fr',
    'modal.order.scope': 'Télescope (optionnel)',
    'modal.order.scopePh': 'ex. Dobson 250/1200',
    'modal.order.notes': 'Notes de livraison',
    'modal.order.notesPh': 'Précisions éventuelles...',
    'modal.order.submit': 'Confirmer la commande à 149€',
    'modal.order.submitting': 'Envoi en cours...',
    'modal.order.retry': 'Réessayer',
    'modal.order.successTitle': 'Commande enregistrée !',
    'modal.order.successDesc': 'Votre réservation à 149,00 € est bien enregistrée.',
    'modal.order.refLabel': 'Référence :',
    'modal.order.errValidation': 'Veuillez saisir un nom valide (2 caractères min.) et un e-mail valide.',
    'modal.order.errOffline': 'Hors-ligne. Vérifiez votre connexion et réessayez.',
    'modal.order.errServer': 'Erreur serveur temporaire. Veuillez réessayer.',
    'modal.demo.title': 'Démo Vidéo — StarFinder sur le Terrain',
    'modal.demo.subtitle': 'Aperçu interactif de la séquence de plate-solving.',
    'modal.demo.s1': '01. Capture stellaire 400ms',
    'modal.demo.s2': '02. Plate-solving local (1.2s)',
    'modal.demo.s3': '03. Target Locked sur M42 Orion'
  },

  es: {
    'meta.title': 'StarFinder — Apuntado Óptico Asistido por Plate-Solving',
    'meta.description': 'Unidad hardware plug-and-play para telescopios. Encuentra cualquier objeto de cielo profundo en menos de 2 segundos.',
    'a11y.skip': 'Ir al contenido',
    'nav.why': 'Ventajas',
    'nav.how': 'Cómo funciona',
    'nav.features': 'Especificaciones',
    'nav.pricing': 'Oferta',
    'nav.faq': 'FAQ',
    'nav.langLabel': 'Idioma',
    'nav.cta': 'Pedir Ahora',
    'nav.menuOpen': 'Abrir menú',
    'hero.badge': 'HARDWARE PLUG & PLAY • PLATE-SOLVING ÓPTICO',
    'hero.title': 'Encuentra cualquier objeto de cielo profundo en menos de 2 segundos.',
    'hero.subtitle': 'StarFinder se acopla a la zapata del buscador y convierte cualquier telescopio Dobson o montura manual en un sistema Push-To de alta precisión.',
    'hero.ctaPrimary': 'Comprar por 149€',
    'hero.ctaSecondary': 'Ver Vídeo Demo',
    'hero.promoNote': 'Promo Lanzamiento -25% (199€ → 149€) • Sin app • 100% Offline',
    'sim.title': 'SIMULADOR PLATE-SOLVING EN VIVO',
    'sim.statusScanning': 'ESCANEANDO CIELO...',
    'sim.statusLocked': 'TARGET LOCKED',
    'sim.instruction': 'Haz clic en un objetivo celeste para iniciar el escaneo óptico:',
    'sim.targetsAria': 'Objetivos celestes',
    'sim.m42': 'Nebulosa de Orión',
    'sim.m31': 'Galaxia de Andrómeda',
    'sim.m13': 'Cúmulo de Hércules',
    'sim.logScanning': 'Reconociendo asterismos...',
    'sim.logLocked': 'Solving plates... RA/DEC locked',
    'sim.hintMove': 'Sigue las flechas en tu telescopio',
    'sim.hintLocked': '¡Objetivo centrado en el ocular!',
    'stats.catalog': 'Objetos del catálogo estelar integrado',
    'stats.solve': 'Tiempo medio de Plate-Solving',
    'stats.calib': 'Calibraciones requeridas',
    'stats.offline': 'Offline, funciona sin Internet',
    'problem.eyebrow': 'POR QUÉ STARFINDER',
    'problem.title': 'Olvida el star-hopping a oscuras',
    'problem.subtitle': 'Dedica menos tiempo a buscar estrellas y más tiempo a observar galaxias y nebulosas.',
    'problem.c1.tag': 'Sin búsquedas a ciegas',
    'problem.c1.title': 'Adiós al star-hopping frustrante',
    'problem.c1.desc': 'Sin mapas de papel invertidos. StarFinder fotografía el campo estelar y calcula la posición exacta en tiempo real.',
    'problem.c2.tag': 'Cero encoders',
    'problem.c2.title': 'Sin alineación de 3 estrellas',
    'problem.c2.desc': 'Sin cables ni nivelación crítica. Enciende la unidad, apunta al cielo y el solver se fija solo.',
    'problem.c3.tag': 'Web App integrada',
    'problem.c3.title': 'Wi-Fi directo, cero apps',
    'problem.c3.desc': 'Conéctate al Wi-Fi de StarFinder y abre el navegador en iOS o Android sin instalar nada.',
    'how.eyebrow': 'FLUJO DE USO',
    'how.title': 'Del montaje al cielo profundo',
    'how.progressLabel': 'PROGRESO DE SECUENCIA',
    'how.s1.tag': 'MECÁNICA',
    'how.s1.title': 'Acopla en la zapata estándar',
    'how.s1.desc': 'Inserta StarFinder en la base buscadora Vixen/Synta y aprieta el tornillo.',
    'how.s2.tag': 'CONECTIVIDAD',
    'how.s2.title': 'Conéctate al Wi-Fi directo',
    'how.s2.desc': 'Enciende el dispositivo y une tu móvil a su red Wi-Fi local sin Internet.',
    'how.s3.tag': 'GUÍA PUSH-TO',
    'how.s3.title': 'Apunta siguiendo las flechas',
    'how.s3.desc': 'Elige un objeto del catálogo Messier/NGC/IC y sigue las flechas hasta Target Locked.',
    'how.s4.tag': 'OBSERVACIÓN',
    'how.s4.title': 'Observa el cielo profundo',
    'how.s4.desc': 'Mira por el ocular: galaxias y nebulosas centradas preservando tu visión nocturna.',
    'features.eyebrow': 'ESPECIFICACIONES',
    'features.title': 'Hardware creado para noches de observación',
    'features.subtitle': 'Óptica luminosa, solver ultrarrápido e interfaz roja para proteger la visión nocturna.',
    'features.b1.badge': 'PLATE-SOLVING RADAR',
    'features.b1.title': 'Reconocimiento en menos de 2 segundos',
    'features.b1.desc': 'Sensor CMOS monocromo de alta sensibilidad con lente f/1.4 y más de 14.000 objetos offline.',
    'features.b2.badge': 'NIGHT-VISION UI',
    'features.b2.toggle': 'Probar UI Roja',
    'features.b2.title': 'Modo Visión Nocturna nativo',
    'features.b2.desc': 'Interfaz rojo profundo 650nm para preservar tu adaptación a la oscuridad.',
    'features.spot.badge': 'VÍDEO SPOT 9:16',
    'features.spot.title': 'StarFinder en acción bajo las estrellas',
    'features.spot.desc': 'Mira el spot oficial: desde el montaje en Dobson hasta la guía Push-To en el móvil.',
    'features.spot.cta': 'Ver con audio',
    'features.exploded.badge': 'ARQUITECTURA CAD MODULAR',
    'features.exploded.title': 'Diseño mecánico compacto y sellado',
    'features.exploded.desc': 'Torreta óptica dedicada, chasis IP54 antihumedad y cola de milano Vixen/Synta integrada.',
    'features.b3.badge': '100% OFFLINE',
    'features.b3.title': 'Hotspot Wi-Fi autónomo',
    'features.b3.desc': 'Sin cobertura móvil en montaña. Actualizaciones OTA desde el navegador.',
    'features.b4.badge': 'AJUSTE UNIVERSAL',
    'features.b4.title': 'Cola de milano Vixen / Synta',
    'features.b4.desc': 'Compatible con Dobson, refractores y SCT + rosca 1/4"-20.',
    'features.b5.badge': 'CAMPO',
    'features.b5.title': 'USB-C 8h • Protección IP54 (-10°C)',
    'features.b5.desc': 'Batería de 8 horas + alimentación USB-C y carcasa sellada contra el rocío.',
    'pricing.eyebrow': 'OFERTA DE LANZAMIENTO',
    'pricing.title': 'StarFinder Plug & Play Edition',
    'pricing.subtitle': 'Unidad hardware terminada, calibrada de fábrica y lista para observar.',
    'pricing.badge': '-25% PROMO LANZAMIENTO',
    'pricing.shipping': 'Envío 48/72h • Garantía 24 meses • Devolución 30 días',
    'pricing.includesTitle': 'Equipamiento completo incluido:',
    'pricing.item1': 'Unidad StarFinder calibrada (óptica f/1.4 + CMOS)',
    'pricing.item2': 'Montura integrada Vixen / Synta',
    'pricing.item3': 'Cable USB-C trenzado resistente al frío',
    'pricing.item4': 'Estuche rígido acolchado antihumedad',
    'pricing.item5': 'Base de datos offline Messier/NGC/IC + OTA',
    'pricing.cta': 'Pedir StarFinder por 149€',
    'faq.eyebrow': 'PREGUNTAS FRECUENTES',
    'faq.title': 'Todo lo que necesitas saber',
    'faq.q1': '¿Funciona en cualquier Dobson o montura manual?',
    'faq.a1': 'Sí. Se acopla en la zapata estándar Vixen/Synta sin cables ni encoders.',
    'faq.q2': '¿Necesita Internet en el campo?',
    'faq.a2': 'No. El motor y los catálogos son 100% offline mediante su propio Wi-Fi.',
    'faq.q3': '¿Tengo que instalar una aplicación?',
    'faq.a3': 'Ninguna app. Solo abre el navegador móvil.',
    'faq.q4': '¿Cómo funciona la garantía y devolución?',
    'faq.a4': 'Incluye 24 meses de garantía oficial y 30 días de devolución gratuita.',
    'footer.copy': '© 2026 StarFinder Optics. Todos los derechos reservados.',
    'modal.close': 'Cerrar',
    'modal.order.title': 'Pedir StarFinder — Promo Lanzamiento',
    'modal.order.subtitle': 'Asegura el precio de lanzamiento de 149,00 € (-25%).',
    'modal.order.name': 'Nombre completo',
    'modal.order.namePh': 'ej. Carlos Ruiz',
    'modal.order.email': 'Correo electrónico',
    'modal.order.emailPh': 'nombre@ejemplo.es',
    'modal.order.scope': 'Telescopio (opcional)',
    'modal.order.scopePh': 'ej. Dobson 250/1200',
    'modal.order.notes': 'Notas de envío',
    'modal.order.notesPh': 'Detalles adicionales...',
    'modal.order.submit': 'Confirmar pedido por 149€',
    'modal.order.submitting': 'Enviando pedido...',
    'modal.order.retry': 'Reintentar',
    'modal.order.successTitle': '¡Pedido registrado!',
    'modal.order.successDesc': 'Hemos recibido tu reserva a 149,00 €.',
    'modal.order.refLabel': 'Referencia:',
    'modal.order.errValidation': 'Introduce un nombre válido (mín. 2 caracteres) y un correo válido.',
    'modal.order.errOffline': 'Sin conexión. Comprueba tu red y pulsa Reintentar.',
    'modal.order.errServer': 'Error temporal del servidor. Pulsa Reintentar.',
    'modal.demo.title': 'Vídeo Demo — StarFinder en Acción',
    'modal.demo.subtitle': 'Vista previa interactiva de la secuencia de plate-solving.',
    'modal.demo.s1': '01. Captura estelar 400ms',
    'modal.demo.s2': '02. Plate-solving local (1.2s)',
    'modal.demo.s3': '03. Target Locked en M42 Orión'
  },

  pl: {
    'meta.title': 'StarFinder — Optyczny System Push-To z Plate-Solvingiem',
    'meta.description': 'Urządzenie plug-and-play do teleskopów. Znajdź dowolny obiekt głębokiego nieba w mniej niż 2 sekundy.',
    'a11y.skip': 'Przejdź do treści',
    'nav.why': 'Zalety',
    'nav.how': 'Jak działa',
    'nav.features': 'Specyfikacja',
    'nav.pricing': 'Oferta',
    'nav.faq': 'FAQ',
    'nav.langLabel': 'Język',
    'nav.cta': 'Zamów teraz',
    'nav.menuOpen': 'Otwórz menu',
    'hero.badge': 'SPRZĘT PLUG & PLAY • OPTYCZNY PLATE-SOLVING',
    'hero.title': 'Znajdź dowolny obiekt głębokiego nieba w mniej niż 2 sekundy.',
    'hero.subtitle': 'StarFinder montuje się w stopce szukacza i zamienia każdy teleskop Dobsona lub montaż ręczny w precyzyjny system Push-To.',
    'hero.ctaPrimary': 'Kup za 149€',
    'hero.ctaSecondary': 'Zobacz wideo demo',
    'hero.promoNote': 'Promocja -25% (199€ → 149€) • Bez aplikacji • 100% Offline',
    'sim.title': 'SYMULATOR PLATE-SOLVING NA ŻYWO',
    'sim.statusScanning': 'SKANOWANIE NIEBA...',
    'sim.statusLocked': 'TARGET LOCKED',
    'sim.instruction': 'Kliknij obiekt niebieski, aby uruchomić skan optyczny:',
    'sim.targetsAria': 'Obiekty niebieskie',
    'sim.m42': 'Mgławica Oriona',
    'sim.m31': 'Galaktyka Andromedy',
    'sim.m13': 'Gromada Herkulesa',
    'sim.logScanning': 'Rozpoznawanie asteryzmów...',
    'sim.logLocked': 'Solving plates... RA/DEC locked',
    'sim.hintMove': 'Podążaj za strzałkami na teleskopie',
    'sim.hintLocked': 'Obiekt wycentrowany w okularze!',
    'stats.catalog': 'Obiektów w katalogu offline',
    'stats.solve': 'Średni czas Plate-Solvingu',
    'stats.calib': 'Wymagane kalibracje',
    'stats.offline': 'Praca offline bez Internetu',
    'problem.eyebrow': 'DLACZEGO STARFINDER',
    'problem.title': 'Koniec ze żmudnym star-hoppingiem',
    'problem.subtitle': 'Mniej czasu na szukanie gwiazd, więcej na obserwację mgławic i galaktyk.',
    'problem.c1.tag': 'Bez szukania po omacku',
    'problem.c1.title': 'Pożegnaj frustrujący star-hopping',
    'problem.c1.desc': 'Koniec z odwróconymi mapami. StarFinder fotografuje pole gwiazd i wylicza dokładną pozycję w czasie rzeczywistym.',
    'problem.c2.tag': 'Zero enkoderów',
    'problem.c2.title': 'Bez alignacji na 3 gwiazdy',
    'problem.c2.desc': 'Bez kabli i poziomowania. Włączasz, kierujesz na niebo i solver sam blokuje pozycję.',
    'problem.c3.tag': 'Wbudowana Web App',
    'problem.c3.title': 'Bezpośrednie Wi-Fi, zero aplikacji',
    'problem.c3.desc': 'Połącz się z Wi-Fi StarFinder i otwórz przeglądarkę na iOS lub Androidzie.',
    'how.eyebrow': 'JAK TO DZIAŁA',
    'how.title': 'Od montażu do głębokiego nieba',
    'how.progressLabel': 'POSTĘP SEKWENCJI',
    'how.s1.tag': 'MECHANIKA',
    'how.s1.title': 'Zamontuj w stopce szukacza',
    'how.s1.desc': 'Wsuń StarFinder w standardową stopkę Vixen/Synta i dokręć śrubę.',
    'how.s2.tag': 'ŁĄCZNOŚĆ',
    'how.s2.title': 'Połącz z lokalnym Wi-Fi',
    'how.s2.desc': 'Włącz urządzenie i połącz telefon z jego siecią Wi-Fi bez dostępu do Internetu.',
    'how.s3.tag': 'PROWADZENIE PUSH-TO',
    'how.s3.title': 'Celuj według strzałek',
    'how.s3.desc': 'Wybierz obiekt z katalogu Messier/NGC/IC i podążaj za strzałkami aż do Target Locked.',
    'how.s4.tag': 'OBSERWACJA',
    'how.s4.title': 'Obserwuj głębokie niebo',
    'how.s4.desc': 'Spójrz w okular: galaktyki i mgławice idealnie wycentrowane z zachowaniem adaptacji wzroku.',
    'features.eyebrow': 'SPECYFIKACJA',
    'features.title': 'Sprzęt stworzony na nocne obserwacje',
    'features.subtitle': 'Jasna optyka, szybki solver i czerwony tryb Night-Vision chroniący wzrok.',
    'features.b1.badge': 'PLATE-SOLVING RADAR',
    'features.b1.title': 'Rozpoznawanie w mniej niż 2 sekundy',
    'features.b1.desc': 'Czuły sensor CMOS z obiektywem f/1.4 i bazą ponad 14 000 obiektów offline.',
    'features.b2.badge': 'NIGHT-VISION UI',
    'features.b2.toggle': 'Testuj czerwone UI',
    'features.b2.title': 'Natywny tryb Night-Vision',
    'features.b2.desc': 'Głęboka czerwień 650nm chroni adaptację wzroku do ciemności.',
    'features.spot.badge': 'WIDEO SPOT 9:16',
    'features.spot.title': 'StarFinder w akcji pod gwiazdami',
    'features.spot.desc': 'Zobacz oficjalny spot: od montażu na Dobsonie po prowadzenie na smartfonie.',
    'features.spot.cta': 'Odtwórz z dźwiękiem',
    'features.exploded.badge': 'MODUŁOWA ARCHITEKTURA CAD',
    'features.exploded.title': 'Kompaktowa, szczelna konstrukcja',
    'features.exploded.desc': 'Dedykowana wieżyczka optyczna, obudowa IP54 i zintegrowana stopka Vixen/Synta.',
    'features.b3.badge': '100% OFFLINE',
    'features.b3.title': 'Autonomiczny hotspot Wi-Fi',
    'features.b3.desc': 'Działa bez zasięgu GSM. Aktualizacje OTA przez przeglądarkę.',
    'features.b4.badge': 'UNIWERSALNY',
    'features.b4.title': 'Standard Vixen / Synta',
    'features.b4.desc': 'Pasuje do Dobsonów, refraktorów i SCT + gwint 1/4"-20.',
    'features.b5.badge': 'W TEREN',
    'features.b5.title': 'USB-C 8h • IP54 (-10°C)',
    'features.b5.desc': 'Wbudowana bateria na 8h + zasilanie USB-C i obudowa odporna na rosę.',
    'pricing.eyebrow': 'OFERTA PREMIEROWA',
    'pricing.title': 'StarFinder Plug & Play Edition',
    'pricing.subtitle': 'Gotowe, skalibrowane fabrycznie urządzenie na pierwszą pogodną noc.',
    'pricing.badge': '-25% PROMOCJA',
    'pricing.shipping': 'Wysyłka 48/72h • 24 mies. gwarancji • 30 dni zwrotu',
    'pricing.includesTitle': 'Pełen zestaw w pudełku:',
    'pricing.item1': 'Skalibrowany moduł StarFinder (f/1.4 + CMOS)',
    'pricing.item2': 'Zintegrowana stopka Vixen / Synta',
    'pricing.item3': 'Mrozoodporny kabel USB-C w oplocie',
    'pricing.item4': 'Sztywne etui ochronne odporne na wilgoć',
    'pricing.item5': 'Baza offline Messier/NGC/IC + aktualizacje OTA',
    'pricing.cta': 'Zamów StarFinder za 149€',
    'faq.eyebrow': 'FAQ',
    'faq.title': 'Najczęstsze pytania',
    'faq.q1': 'Czy działa z każdym Dobsonem i montażem ręcznym?',
    'faq.a1': 'Tak. Pasuje do standardowej stopki Vixen/Synta bez kabli i enkoderów.',
    'faq.q2': 'Czy w terenie potrzebny jest Internet?',
    'faq.a2': 'Nie. Solver i katalogi działają w 100% offline przez lokalne Wi-Fi.',
    'faq.q3': 'Czy muszę instalować aplikację?',
    'faq.a3': 'Nie. Wystarczy dowolna przeglądarka w telefonie.',
    'faq.q4': 'Jak wygląda gwarancja i zwrot?',
    'faq.a4': '24 miesiące gwarancji oraz 30 dni na darmowy zwrot.',
    'footer.copy': '© 2026 StarFinder Optics. Wszelkie prawa zastrzeżone.',
    'modal.close': 'Zamknij',
    'modal.order.title': 'Zamów StarFinder — Promocja',
    'modal.order.subtitle': 'Zarezerwuj w cenie premierowej 149,00 € (-25%).',
    'modal.order.name': 'Imię i nazwisko',
    'modal.order.namePh': 'np. Jan Kowalski',
    'modal.order.email': 'E-mail',
    'modal.order.emailPh': 'nazwa@przyklad.pl',
    'modal.order.scope': 'Teleskop (opcjonalnie)',
    'modal.order.scopePh': 'np. Dobson 10"',
    'modal.order.notes': 'Uwagi do wysyłki',
    'modal.order.notesPh': 'Dodatkowe informacje...',
    'modal.order.submit': 'Potwierdź zamówienie za 149€',
    'modal.order.submitting': 'Wysyłanie zamówienia...',
    'modal.order.retry': 'Ponów',
    'modal.order.successTitle': 'Zamówienie przyjęte!',
    'modal.order.successDesc': 'Zarejestrowaliśmy rezerwację w cenie 149,00 €.',
    'modal.order.refLabel': 'Numer referencyjny:',
    'modal.order.errValidation': 'Podaj poprawne imię (min. 2 znaki) i adres e-mail.',
    'modal.order.errOffline': 'Brak połączenia z Internetem. Sprawdź sieć i kliknij Ponów.',
    'modal.order.errServer': 'Tymczasowy błąd serwera. Spróbuj ponownie.',
    'modal.demo.title': 'Wideo Demo — StarFinder w Terenie',
    'modal.demo.subtitle': 'Interaktywny podgląd sekwencji plate-solvingu.',
    'modal.demo.s1': '01. Ekspozycja nieba 400ms',
    'modal.demo.s2': '02. Lokalny plate-solving (1.2s)',
    'modal.demo.s3': '03. Target Locked na M42 Orion'
  },

  pt: {
    'meta.title': 'StarFinder — Apontamento Óptico Assistido por Plate-Solving',
    'meta.description': 'Dispositivo plug-and-play para telescópios. Encontre qualquer objeto do céu profundo em menos de 2 segundos.',
    'a11y.skip': 'Ir para o conteúdo',
    'nav.why': 'Vantagens',
    'nav.how': 'Como funciona',
    'nav.features': 'Especificações',
    'nav.pricing': 'Oferta',
    'nav.faq': 'FAQ',
    'nav.langLabel': 'Idioma',
    'nav.cta': 'Encomendar',
    'nav.menuOpen': 'Abrir menu',
    'hero.badge': 'HARDWARE PLUG & PLAY • PLATE-SOLVING ÓPTICO',
    'hero.title': 'Encontre qualquer objeto do céu profundo em menos de 2 segundos.',
    'hero.subtitle': 'O StarFinder encaixa na sapata do buscador e transforma qualquer telescópio Dobsoniano ou montagem manual num sistema Push-To de alta precisão.',
    'hero.ctaPrimary': 'Comprar por 149€',
    'hero.ctaSecondary': 'Ver Vídeo Demo',
    'hero.promoNote': 'Promo Lançamento -25% (199€ → 149€) • Sem app • 100% Offline',
    'sim.title': 'SIMULADOR PLATE-SOLVING AO VIVO',
    'sim.statusScanning': 'A ANALISAR CÉU...',
    'sim.statusLocked': 'TARGET LOCKED',
    'sim.instruction': 'Clique num alvo celeste para iniciar a leitura óptica:',
    'sim.targetsAria': 'Alvos celestes',
    'sim.m42': 'Nebulosa de Órion',
    'sim.m31': 'Galáxia de Andrómeda',
    'sim.m13': 'Aglomerado de Hércules',
    'sim.logScanning': 'A reconhecer asterismos...',
    'sim.logLocked': 'Solving plates... RA/DEC locked',
    'sim.hintMove': 'Siga as setas no telescópio',
    'sim.hintLocked': 'Alvo centrado na ocular!',
    'stats.catalog': 'Objetos do catálogo estelar integrado',
    'stats.solve': 'Tempo médio de Plate-Solving',
    'stats.calib': 'Calibrações necessárias',
    'stats.offline': 'Offline, funciona sem Internet',
    'problem.eyebrow': 'PORQUÊ O STARFINDER',
    'problem.title': 'Esqueça o star-hopping no escuro',
    'problem.subtitle': 'Passe menos tempo a procurar estrelas e mais tempo a observar galáxias e nebulosas.',
    'problem.c1.tag': 'Sem procurar às cegas',
    'problem.c1.title': 'Adeus ao star-hopping frustrante',
    'problem.c1.desc': 'Sem mapas invertidos. O StarFinder fotografa o campo estelar e calcula a posição exata em tempo real.',
    'problem.c2.tag': 'Zero encoders',
    'problem.c2.title': 'Sem alinhamento de 3 estrelas',
    'problem.c2.desc': 'Sem cabos nem nivelamento crítico. Ligue, aponte para o céu e o solver fixa-se sozinho.',
    'problem.c3.tag': 'Web App integrada',
    'problem.c3.title': 'Wi-Fi direto, zero apps',
    'problem.c3.desc': 'Ligue-se ao Wi-Fi do StarFinder e abra o navegador no iOS ou Android sem instalar nada.',
    'how.eyebrow': 'FLUXO DE USO',
    'how.title': 'Da montagem ao céu profundo',
    'how.progressLabel': 'PROGRESSO DA SEQUÊNCIA',
    'how.s1.tag': 'MECÂNICA',
    'how.s1.title': 'Encaixe na sapata padrão',
    'how.s1.desc': 'Insira o StarFinder na base Vixen/Synta do telescópio e aperte o parafuso.',
    'how.s2.tag': 'CONETIVIDADE',
    'how.s2.title': 'Ligue ao Wi-Fi direto',
    'how.s2.desc': 'Ligue o aparelho e conecte o telemóvel à rede Wi-Fi local sem Internet.',
    'how.s3.tag': 'GUIA PUSH-TO',
    'how.s3.title': 'Aponte seguindo as setas',
    'how.s3.desc': 'Escolha um alvo Messier/NGC/IC e siga as setas até Target Locked.',
    'how.s4.tag': 'OBSERVAÇÃO',
    'how.s4.title': 'Observe o céu profundo',
    'how.s4.desc': 'Olhe pela ocular: galáxias e nebulosas centradas preservando a visão noturna.',
    'features.eyebrow': 'ESPECIFICAÇÕES',
    'features.title': 'Hardware criado para noites de observação',
    'features.subtitle': 'Óptica luminosa, solver ultrarrápido e interface vermelha para proteger a visão noturna.',
    'features.b1.badge': 'PLATE-SOLVING RADAR',
    'features.b1.title': 'Reconhecimento em menos de 2 segundos',
    'features.b1.desc': 'Sensor CMOS monocromático com lente f/1.4 e mais de 14.000 objetos offline.',
    'features.b2.badge': 'NIGHT-VISION UI',
    'features.b2.toggle': 'Testar UI Vermelha',
    'features.b2.title': 'Modo Visão Noturna nativo',
    'features.b2.desc': 'Interface vermelho profundo 650nm para preservar a adaptação ao escuro.',
    'features.spot.badge': 'VÍDEO SPOT 9:16',
    'features.spot.title': 'StarFinder em ação sob as estrelas',
    'features.spot.desc': 'Veja o spot oficial: da montagem no Dobsoniano à orientação no smartphone.',
    'features.spot.cta': 'Abrir com Áudio',
    'features.exploded.badge': 'ARQUITETURA CAD MODULAR',
    'features.exploded.title': 'Design mecânico compacto e selado',
    'features.exploded.desc': 'Torreta ótica dedicada, chassis IP54 anti-orvalho e calha Vixen/Synta integrada.',
    'features.b3.badge': '100% OFFLINE',
    'features.b3.title': 'Hotspot Wi-Fi autónomo',
    'features.b3.desc': 'Sem rede móvel necessária. Atualizações OTA pelo navegador.',
    'features.b4.badge': 'ENCAIXE UNIVERSAL',
    'features.b4.title': 'Calha padrão Vixen / Synta',
    'features.b4.desc': 'Compatível com Dobson, refratores e SCT + rosca 1/4"-20.',
    'features.b5.badge': 'CAMPO',
    'features.b5.title': 'USB-C 8h • Proteção IP54 (-10°C)',
    'features.b5.desc': 'Bateria de 8 horas + alimentação USB-C e caixa selada contra orvalho.',
    'pricing.eyebrow': 'OFERTA DE LANÇAMENTO',
    'pricing.title': 'StarFinder Plug & Play Edition',
    'pricing.subtitle': 'Unidade finalizada, calibrada de fábrica e pronta para observar.',
    'pricing.badge': '-25% PROMO LANÇAMENTO',
    'pricing.shipping': 'Envio 48/72h • Garantia 24 meses • Devolução 30 dias',
    'pricing.includesTitle': 'Equipamento completo incluído:',
    'pricing.item1': 'Unidade StarFinder calibrada (óptica f/1.4 + CMOS)',
    'pricing.item2': 'Suporte integrado Vixen / Synta',
    'pricing.item3': 'Cabo USB-C entrançado resistente ao frio',
    'pricing.item4': 'Estojo rígido almofadado antihumidade',
    'pricing.item5': 'Base de dados offline Messier/NGC/IC + OTA',
    'pricing.cta': 'Encomendar StarFinder por 149€',
    'faq.eyebrow': 'PERGUNTAS FREQUENTES',
    'faq.title': 'Tudo o que precisa de saber',
    'faq.q1': 'Funciona em qualquer Dobsoniano ou montagem manual?',
    'faq.a1': 'Sim. Encaixa na sapata padrão Vixen/Synta sem cabos nem encoders.',
    'faq.q2': 'Precisa de Internet no campo?',
    'faq.a2': 'Não. O motor e os catálogos funcionam 100% offline via Wi-Fi local.',
    'faq.q3': 'Preciso de instalar alguma app?',
    'faq.a3': 'Nenhuma app. Basta usar o navegador do telemóvel.',
    'faq.q4': 'Como funcionam a garantia e devoluções?',
    'faq.a4': 'Garantia oficial de 24 meses e 30 dias de devolução gratuita.',
    'footer.copy': '© 2026 StarFinder Optics. Todos os direitos reservados.',
    'modal.close': 'Fechar',
    'modal.order.title': 'Encomendar StarFinder — Promo Lançamento',
    'modal.order.subtitle': 'Garanta o preço de lançamento de 149,00 € (-25%).',
    'modal.order.name': 'Nome completo',
    'modal.order.namePh': 'ex. João Silva',
    'modal.order.email': 'Email',
    'modal.order.emailPh': 'nome@exemplo.pt',
    'modal.order.scope': 'Telescópio (opcional)',
    'modal.order.scopePh': 'ex. Dobson 250/1200',
    'modal.order.notes': 'Notas de envio',
    'modal.order.notesPh': 'Detalhes adicionais...',
    'modal.order.submit': 'Confirmar encomenda por 149€',
    'modal.order.submitting': 'A enviar encomenda...',
    'modal.order.retry': 'Tentar novamente',
    'modal.order.successTitle': 'Encomenda registada!',
    'modal.order.successDesc': 'Recebemos a sua reserva por 149,00 €.',
    'modal.order.refLabel': 'Referência:',
    'modal.order.errValidation': 'Introduza um nome válido (mín. 2 caracteres) e um email válido.',
    'modal.order.errOffline': 'Sem ligação à Internet. Verifique a rede e tente novamente.',
    'modal.order.errServer': 'Erro temporário do servidor. Tente novamente.',
    'modal.demo.title': 'Vídeo Demo — StarFinder no Campo',
    'modal.demo.subtitle': 'Pré-visualização interativa da sequência de plate-solving.',
    'modal.demo.s1': '01. Captura estelar 400ms',
    'modal.demo.s2': '02. Plate-solving local (1.2s)',
    'modal.demo.s3': '03. Target Locked em M42 Órion'
  }
};

const ORDER_STATES = Object.freeze({
  IDLE: 'IDLE',
  VALIDATING: 'VALIDATING',
  SUBMITTING: 'SUBMITTING',
  SUCCESS: 'SUCCESS',
  ERROR: 'ERROR'
});

const ALLOWED_TRANSITIONS = Object.freeze({
  [ORDER_STATES.IDLE]: [ORDER_STATES.VALIDATING],
  [ORDER_STATES.VALIDATING]: [ORDER_STATES.SUBMITTING, ORDER_STATES.ERROR, ORDER_STATES.IDLE],
  [ORDER_STATES.SUBMITTING]: [ORDER_STATES.SUCCESS, ORDER_STATES.ERROR],
  [ORDER_STATES.ERROR]: [ORDER_STATES.VALIDATING, ORDER_STATES.IDLE],
  [ORDER_STATES.SUCCESS]: [ORDER_STATES.IDLE]
});

function createOrderFSM() {
  let state = ORDER_STATES.IDLE;
  let context = { errorKey: null, referenceId: null };
  const listeners = new Set();

  function notify() {
    listeners.forEach((fn) => fn({ state, context: { ...context } }));
  }

  return {
    getState: () => state,
    transitionTo(nextState, payload = {}) {
      const allowed = ALLOWED_TRANSITIONS[state] || [];
      if (!allowed.includes(nextState)) {
        throw new Error(`Invalid FSM transition: ${state} -> ${nextState}`);
      }
      state = nextState;
      context = { ...context, ...payload };
      notify();
    },
    reset() {
      state = ORDER_STATES.IDLE;
      context = { errorKey: null, referenceId: null };
      notify();
    },
    subscribe(fn) {
      listeners.add(fn);
      fn({ state, context: { ...context } });
      return () => listeners.delete(fn);
    }
  };
}

function t(lang, key) {
  const dict = DICTIONARY[lang] || DICTIONARY[DEFAULT_LANG];
  return Object.prototype.hasOwnProperty.call(dict, key) ? dict[key] : (DICTIONARY[DEFAULT_LANG][key] || key);
}

function detectInitialLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && SUPPORTED_LANGS.includes(saved)) return saved;
  } catch {
    // ignore
  }
  const nav = (typeof navigator !== 'undefined' && navigator.language) ? navigator.language.slice(0, 2).toLowerCase() : DEFAULT_LANG;
  return SUPPORTED_LANGS.includes(nav) ? nav : DEFAULT_LANG;
}

function applyTranslations(lang) {
  const resolved = SUPPORTED_LANGS.includes(lang) ? lang : DEFAULT_LANG;
  if (typeof document !== 'undefined') {
    document.documentElement.lang = resolved;
    document.title = t(resolved, 'meta.title');
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', t(resolved, 'meta.description'));

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (k) el.textContent = t(resolved, k);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const k = el.getAttribute('data-i18n-placeholder');
      if (k) el.setAttribute('placeholder', t(resolved, k));
    });
    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const k = el.getAttribute('data-i18n-aria');
      if (k) el.setAttribute('aria-label', t(resolved, k));
    });
  }
  try {
    localStorage.setItem(STORAGE_KEY, resolved);
  } catch {
    // ignore
  }
  return resolved;
}

let currentLang = DEFAULT_LANG;

function lerp(start, end, factor) {
  return start + (end - start) * factor;
}

/* 1. 3D Parallax Starfield Canvas */
function initStarfield3D() {
  const canvas = document.getElementById('starfield-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let w = 0;
  let h = 0;
  let stars = [];
  let mouseX = 0;
  let mouseY = 0;
  let targetMouseX = 0;
  let targetMouseY = 0;
  let scrollY = 0;

  function build() {
    const count = Math.min(240, Math.max(90, Math.floor((w * h) / 7000)));
    stars = Array.from({ length: count }, () => {
      const layer = Math.floor(Math.random() * 3) + 1;
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        layer,
        r: layer * 0.55 + 0.25,
        alpha: 0.25 + layer * 0.22,
        phase: Math.random() * Math.PI * 2
      };
    });
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    build();
    render(0);
  }

  function render(time) {
    ctx.clearRect(0, 0, w, h);
    mouseX = lerp(mouseX, targetMouseX, 0.06);
    mouseY = lerp(mouseY, targetMouseY, 0.06);
    scrollY = lerp(scrollY, window.scrollY, 0.12);

    for (let i = 0; i < stars.length; i += 1) {
      const s = stars[i];
      const parallax = s.layer * 10;
      const sx = ((s.x + mouseX * parallax) % w + w) % w;
      const sy = ((s.y + mouseY * parallax - scrollY * (s.layer * 0.06)) % h + h) % h;
      const twinkle = reduced ? 0 : Math.sin(time * 0.0015 + s.phase) * 0.15;
      ctx.fillStyle = s.layer === 3
        ? `rgba(186, 230, 253, ${Math.max(0.1, s.alpha + twinkle).toFixed(2)})`
        : `rgba(241, 245, 249, ${Math.max(0.1, s.alpha + twinkle).toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    if (!reduced) {
      window.requestAnimationFrame(render);
    }
  }

  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener('mousemove', (e) => {
    targetMouseX = (e.clientX / Math.max(1, w) - 0.5) * 2;
    targetMouseY = (e.clientY / Math.max(1, h) - 0.5) * 2;
  }, { passive: true });

  resize();
  if (!reduced) window.requestAnimationFrame(render);
}

/* 2. Unified rAF + Lerp Scroll Engine (Reading Bar, Hero Scrub, Sticky Horizontal Scroll, Nav Spy) */
function initScrollEngine() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const readingFill = document.getElementById('reading-progress-fill');
  const hero = document.getElementById('hero');
  const heroCopy = document.getElementById('hero-copy');
  const simulator = document.getElementById('plate-simulator');

  const hOuter = document.getElementById('how-it-works');
  const hViewport = hOuter ? hOuter.querySelector('.hscroll-viewport') : null;
  const hTrack = document.getElementById('hscroll-track');
  const hFill = document.getElementById('hscroll-progress-fill');
  const hCounter = document.getElementById('hscroll-step-indicator');

  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const sections = navLinks.map((a) => document.getElementById(a.getAttribute('data-section'))).filter(Boolean);

  let smoothScroll = window.scrollY;
  let smoothHProgress = 0;

  function updateNavSpy(y) {
    const scrollMid = y + 180;
    let activeId = '';
    sections.forEach((sec) => {
      if (sec.offsetTop <= scrollMid) activeId = sec.id;
    });
    navLinks.forEach((link) => {
      link.classList.toggle('is-active', link.getAttribute('data-section') === activeId);
    });
  }

  function frame() {
    const targetY = window.scrollY;
    smoothScroll = reduced ? targetY : lerp(smoothScroll, targetY, 0.14);

    // A. Reading Progress Bar (0 -> 1)
    if (readingFill) {
      const maxDocScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const docP = Math.max(0, Math.min(1, smoothScroll / maxDocScroll));
      readingFill.style.transform = `scaleX(${docP.toFixed(4)})`;
    }

    // B. Hero Parallax & Simulator Scrubbed Zoom-In
    if (!reduced && hero) {
      const heroH = Math.max(1, hero.offsetHeight);
      const heroP = Math.max(0, Math.min(1, smoothScroll / heroH));
      if (heroCopy) {
        heroCopy.style.transform = `translate3d(0, ${(-heroP * 54).toFixed(2)}px, 0)`;
      }
      if (simulator) {
        const scale = 1 + heroP * 0.08;
        simulator.style.transform = `scale(${scale.toFixed(4)})`;
      }
    }

    // C. Sticky Horizontal Scroll (#how-it-works) on desktop >= 768px
    if (hOuter && hTrack) {
      const isDesktop = window.innerWidth >= 768 && !reduced;
      if (isDesktop) {
        const rect = hOuter.getBoundingClientRect();
        const scrollable = Math.max(1, hOuter.offsetHeight - window.innerHeight);
        const rawP = Math.max(0, Math.min(1, -rect.top / scrollable));
        smoothHProgress = lerp(smoothHProgress, rawP, 0.14);

        const pad = hViewport ? (parseFloat(window.getComputedStyle(hViewport).paddingLeft) || 20) : 20;
        const maxShift = Math.max(0, hTrack.scrollWidth - (window.innerWidth - pad * 2));
        const shiftX = smoothHProgress * maxShift;
        hTrack.style.transform = `translate3d(${(-shiftX).toFixed(2)}px, 0, 0)`;

        if (hFill) hFill.style.width = `${(smoothHProgress * 100).toFixed(1)}%`;
        if (hCounter) {
          const stepNum = Math.min(4, Math.max(1, Math.floor(smoothHProgress * 3.99) + 1));
          hCounter.textContent = `0${stepNum} / 04`;
        }
      } else {
        hTrack.style.transform = '';
        if (hFill) hFill.style.width = '100%';
        if (hCounter) hCounter.textContent = '01 – 04';
      }
    }

    updateNavSpy(targetY);

    if (!reduced) {
      window.requestAnimationFrame(frame);
    }
  }

  if (reduced) {
    window.addEventListener('scroll', frame, { passive: true });
    frame();
  } else {
    window.requestAnimationFrame(frame);
  }
}

/* 3. Clip-Path & Masked Text Staggered Scroll Reveals */
function initScrollReveals() {
  document.querySelectorAll('[data-stagger]').forEach((container) => {
    const items = container.querySelectorAll('[data-reveal]');
    items.forEach((el, index) => {
      el.style.setProperty('--reveal-delay', `${index * 100}ms`);
    });
  });

  const targets = Array.from(document.querySelectorAll('[data-reveal]'));
  if (!targets.length) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || !('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-revealed'));
    return;
  }

  // Trigger Hero reveals immediately after first paint so above-the-fold title animates cleanly
  const heroReveals = targets.filter((el) => el.closest('#hero'));
  if (heroReveals.length) {
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        heroReveals.forEach((el) => el.classList.add('is-revealed'));
      });
    });
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05, rootMargin: '0px 0px -10px 0px' });

  targets.forEach((el) => {
    if (!el.closest('#hero')) io.observe(el);
  });
}

/* 4. Count-Up / Odometer Telemetry Stats */
function initCounters() {
  const stats = Array.from(document.querySelectorAll('.telemetry-value[data-count]'));
  if (!stats.length) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function formatNumber(val, format) {
    if (format === 'thousands') {
      return val.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    }
    return String(val);
  }

  function animateStat(el) {
    const target = Number(el.getAttribute('data-count') || 0);
    const prefix = el.getAttribute('data-prefix') || '';
    const suffix = el.getAttribute('data-suffix') || '';
    const format = el.getAttribute('data-format') || '';
    const isOdometer = el.getAttribute('data-odometer') === 'true';

    if (reduced) {
      el.textContent = `${prefix}${formatNumber(target, format)}${suffix}`;
      el.classList.add('is-complete');
      return;
    }

    const startVal = isOdometer ? 9 : 0;
    const start = performance.now();
    const duration = isOdometer ? 700 : 1150;

    function tick(now) {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      const current = Math.round(startVal + (target - startVal) * eased);
      el.textContent = `${prefix}${formatNumber(current, format)}${suffix}`;

      if (p < 1) {
        window.requestAnimationFrame(tick);
      } else {
        el.textContent = `${prefix}${formatNumber(target, format)}${suffix}`;
        el.classList.add('is-complete');
      }
    }

    window.requestAnimationFrame(tick);
  }

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateStat(entry.target);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    stats.forEach((el) => io.observe(el));
  } else {
    stats.forEach(animateStat);
  }
}

/* 5. Interactive Plate-Solving Simulator */
function initPlateSimulator() {
  const targets = {
    M42: { ra: '05h 35m 17s', dec: '-05° 23′ 28″', arrow: '↗', dist: 3.4, dx: 26, dy: -22 },
    M31: { ra: '00h 42m 44s', dec: '+41° 16′ 09″', arrow: '↖', dist: 2.8, dx: -28, dy: -18 },
    M13: { ra: '16h 41m 41s', dec: '+36° 27′ 36″', arrow: '↘', dist: 1.9, dx: 22, dy: 24 }
  };

  const skyView = document.getElementById('sim-sky-view');
  const statusBadge = document.getElementById('sim-status-badge');
  const skyLog = document.getElementById('sim-sky-log');
  const phoneView = document.getElementById('sim-phone-view');
  const phoneTarget = document.getElementById('sim-phone-target');
  const arrowEl = document.getElementById('sim-arrow');
  const distEl = document.getElementById('sim-distance');
  const raEl = document.getElementById('sim-ra');
  const decEl = document.getElementById('sim-dec');
  const hintEl = document.getElementById('sim-phone-hint');
  const marker = document.getElementById('sim-target-marker');

  let timers = [];

  function clearTimers() {
    timers.forEach((id) => window.clearTimeout(id));
    timers = [];
  }

  function runTarget(key) {
    const info = targets[key] || targets.M42;
    clearTimers();

    document.querySelectorAll('[data-sim-target]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-sim-target') === key);
    });

    if (phoneTarget) phoneTarget.textContent = key;
    if (raEl) raEl.textContent = info.ra;
    if (decEl) decEl.textContent = info.dec;
    if (arrowEl) arrowEl.textContent = info.arrow;
    if (distEl) distEl.textContent = `${info.dist.toFixed(1)}°`;
    if (hintEl) hintEl.textContent = t(currentLang, 'sim.hintMove');
    if (skyLog) skyLog.textContent = t(currentLang, 'sim.logScanning');
    if (statusBadge) {
      statusBadge.textContent = t(currentLang, 'sim.statusScanning');
      statusBadge.classList.add('is-scanning');
    }
    if (phoneView) phoneView.classList.remove('is-locked');
    if (marker) marker.setAttribute('transform', `translate(${info.dx}, ${info.dy})`);

    if (skyView) {
      skyView.classList.remove('is-scanning');
      void skyView.offsetWidth;
      skyView.classList.add('is-scanning');
    }

    timers.push(window.setTimeout(() => {
      if (distEl) distEl.textContent = `${(info.dist * 0.4).toFixed(1)}°`;
      if (skyLog) skyLog.textContent = t(currentLang, 'sim.logLocked');
      if (marker) marker.setAttribute('transform', `translate(${Math.round(info.dx * 0.3)}, ${Math.round(info.dy * 0.3)})`);
    }, 520));

    timers.push(window.setTimeout(() => {
      if (skyView) skyView.classList.remove('is-scanning');
      if (statusBadge) {
        statusBadge.textContent = t(currentLang, 'sim.statusLocked');
        statusBadge.classList.remove('is-scanning');
      }
      if (phoneView) phoneView.classList.add('is-locked');
      if (arrowEl) arrowEl.textContent = '◎';
      if (distEl) distEl.textContent = '0.0°';
      if (hintEl) hintEl.textContent = t(currentLang, 'sim.hintLocked');
      if (marker) marker.setAttribute('transform', 'translate(0, 0)');
    }, 1050));
  }

  document.querySelectorAll('[data-sim-target]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-sim-target');
      if (key) runTarget(key);
    });
  });
}

/* 6. Spotlight Cursor Glow + 3D Tilt + Magnetic Buttons */
function initSpotlightAndTilt() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  if (reduced || !finePointer) return;

  document.querySelectorAll('.spotlight-card, .tilt-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);

      if (card.classList.contains('tilt-card') && (!card.hasAttribute('data-reveal') || card.classList.contains('is-revealed'))) {
        const rx = ((y / rect.height) - 0.5) * -6;
        const ry = ((x / rect.width) - 0.5) * 6;
        card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      }
    });

    card.addEventListener('mouseleave', () => {
      if (card.classList.contains('tilt-card')) {
        card.style.transform = '';
      }
    });
  });

  document.querySelectorAll('.magnetic-btn').forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const dx = (e.clientX - rect.left - rect.width / 2) * 0.14;
      const dy = (e.clientY - rect.top - rect.height / 2) * 0.14;
      btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
}

function initOrderModal() {
  const form = document.getElementById('order-form');
  const errorBox = document.getElementById('order-error-box');
  const errorMsg = document.getElementById('order-error-msg');
  const retryBtn = document.getElementById('order-retry-btn');
  const submitBtn = document.getElementById('order-submit-btn');
  const submitLabel = document.getElementById('order-submit-label');
  const spinner = document.getElementById('order-spinner');
  const successPanel = document.getElementById('order-success-panel');
  const refIdEl = document.getElementById('order-ref-id');

  if (!form) return null;
  const fsm = createOrderFSM();

  fsm.subscribe(({ state, context }) => {
    const isSubmitting = state === ORDER_STATES.SUBMITTING;
    const isError = state === ORDER_STATES.ERROR;
    const isSuccess = state === ORDER_STATES.SUCCESS;

    if (submitBtn) submitBtn.disabled = isSubmitting;
    if (spinner) spinner.hidden = !isSubmitting;
    if (submitLabel) {
      submitLabel.textContent = t(currentLang, isSubmitting ? 'modal.order.submitting' : 'modal.order.submit');
    }
    if (errorBox) errorBox.hidden = !isError;
    if (errorMsg && isError && context.errorKey) {
      errorMsg.textContent = t(currentLang, context.errorKey);
    }
    form.hidden = isSuccess;
    if (successPanel) successPanel.hidden = !isSuccess;
    if (refIdEl && context.referenceId) refIdEl.textContent = context.referenceId;
  });

  async function submitOrder() {
    if (fsm.getState() === ORDER_STATES.SUBMITTING) return;
    fsm.transitionTo(ORDER_STATES.VALIDATING, { errorKey: null });

    const name = (document.getElementById('order-name')?.value || '').trim();
    const email = (document.getElementById('order-email')?.value || '').trim();
    if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      fsm.transitionTo(ORDER_STATES.ERROR, { errorKey: 'modal.order.errValidation' });
      return;
    }
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      fsm.transitionTo(ORDER_STATES.ERROR, { errorKey: 'modal.order.errOffline' });
      return;
    }

    fsm.transitionTo(ORDER_STATES.SUBMITTING, { errorKey: null });
    try {
      if (ORDER_ENDPOINT) {
        const res = await fetch(ORDER_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, lang: currentLang, version: APP_VERSION })
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
      } else {
        await new Promise((r) => window.setTimeout(r, 650));
      }
      fsm.transitionTo(ORDER_STATES.SUCCESS, { referenceId: `SF-2026-${Math.floor(1000 + Math.random() * 9000)}` });
      form.reset();
    } catch {
      fsm.transitionTo(ORDER_STATES.ERROR, { errorKey: 'modal.order.errServer' });
    }
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    submitOrder();
  });
  if (retryBtn) retryBtn.addEventListener('click', submitOrder);
  return fsm;
}

function init() {
  document.documentElement.classList.add('js-ready');
  const versionBadge = document.getElementById('app-version-badge');
  if (versionBadge) versionBadge.textContent = APP_VERSION;

  currentLang = applyTranslations(detectInitialLang());
  const langSelect = document.getElementById('lang-select');
  if (langSelect) {
    langSelect.value = currentLang;
    langSelect.addEventListener('change', (e) => {
      currentLang = applyTranslations(e.target.value);
    });
  }

  initStarfield3D();
  initScrollEngine();
  initScrollReveals();
  initCounters();
  initPlateSimulator();
  initSpotlightAndTilt();

  const orderFSM = initOrderModal();

  const nvBtn = document.getElementById('bento-nv-toggle');
  const nvCard = document.getElementById('bento-nv-card');
  if (nvBtn && nvCard) {
    nvBtn.addEventListener('click', () => {
      const active = nvCard.classList.toggle('is-night-vision');
      nvBtn.setAttribute('aria-pressed', String(active));
    });
  }

  const menuBtn = document.getElementById('mobile-menu-btn');
  const drawer = document.getElementById('mobile-drawer');
  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', () => {
      const open = drawer.hidden;
      drawer.hidden = !open;
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    drawer.querySelectorAll('a, button').forEach((el) => {
      el.addEventListener('click', () => {
        drawer.hidden = true;
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  document.querySelectorAll('.faq-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const panel = document.getElementById(trigger.getAttribute('aria-controls'));
      const expanded = trigger.getAttribute('aria-expanded') === 'true';
      trigger.setAttribute('aria-expanded', String(!expanded));
      if (panel) panel.hidden = expanded;
    });
  });

  function openModal(id) {
    const m = document.getElementById(id);
    if (!m) return;
    m.hidden = false;
    document.body.style.overflow = 'hidden';
    if (id === 'demo-modal') {
      const video = document.getElementById('demo-spot-video');
      if (video) {
        video.play().catch(() => {});
      }
    }
  }

  function closeModal(id) {
    const m = document.getElementById(id);
    if (!m) return;
    m.hidden = true;
    document.body.style.overflow = '';
    if (id === 'demo-modal') {
      const video = document.getElementById('demo-spot-video');
      if (video) {
        video.pause();
        video.currentTime = 0;
      }
    }
  }

  document.querySelectorAll('[data-open-order]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (orderFSM && orderFSM.getState() === ORDER_STATES.SUCCESS) orderFSM.reset();
      openModal('order-modal');
    });
  });

  const demoBtn = document.getElementById('open-demo-btn');
  if (demoBtn) demoBtn.addEventListener('click', () => openModal('demo-modal'));

  const bentoSpotBtn = document.getElementById('open-spot-from-bento');
  if (bentoSpotBtn) bentoSpotBtn.addEventListener('click', () => openModal('demo-modal'));

  const demoDialog = document.querySelector('.modal-dialog-spot');
  const demoVideo = document.getElementById('demo-spot-video');
  document.querySelectorAll('[data-video-format]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const fmt = btn.getAttribute('data-video-format');
      const is169 = fmt === '16-9';
      document.querySelectorAll('[data-video-format]').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      if (demoDialog) demoDialog.classList.toggle('is-16-9', is169);
      if (demoVideo) {
        demoVideo.classList.toggle('is-16-9', is169);
        demoVideo.src = is169 ? 'assets/spot-16-9.mp4' : 'assets/spot-9-16.mp4';
        demoVideo.play().catch(() => {});
      }
    });
  });

  const demoToOrder = document.getElementById('demo-to-order-btn');
  if (demoToOrder) {
    demoToOrder.addEventListener('click', () => {
      closeModal('demo-modal');
      openModal('order-modal');
    });
  }

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => closeModal(btn.getAttribute('data-close-modal')));
  });

  document.querySelectorAll('.modal-backdrop').forEach((bd) => {
    bd.addEventListener('click', (e) => {
      if (e.target === bd) closeModal(bd.id);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-backdrop').forEach((bd) => {
        if (!bd.hidden) closeModal(bd.id);
      });
    }
  });
}

globalThis.StarFinder = {
  APP_VERSION,
  SUPPORTED_LANGS,
  DICTIONARY,
  ORDER_STATES,
  createOrderFSM
};

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
}
})();
