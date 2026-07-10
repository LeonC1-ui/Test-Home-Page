# Box24 – Boxschule Website

Eine statische Website für die (fiktive) Boxschule **Box24**, gebaut mit **HTML5, CSS und JavaScript**.

## Theme

Schwarz, Orange und ein bisschen Rot – für einen kraftvollen, sportlichen Look.

## Seiten

- **Start (`index.html`)** – Startseite mit Hero-Bereich, Vorteilen und Call-to-Action.
- **Trainingsplan (`trainingsplan.html`)** – Wochenplan mit **zufälligen Startzeiten** zwischen 14:00 und 22:00 Uhr. Jede Einheit dauert **1:30 Stunden**. Über den Button „Neue Zeiten“ lassen sich zufällige Zeiten neu generieren.
- **Ausrüstung (`ausruestung.html`)** – Overview, was man zum Training gebrauchen könnte: Boxbandagen (Wraps), Handschuhe, Wasser, Handtuch und Sportschuhe. Mit interaktiver Checkliste und Fortschrittsanzeige.

## Projektstruktur

```
.
├── index.html
├── trainingsplan.html
├── ausruestung.html
├── css/
│   └── style.css
└── js/
    └── script.js
```

## Lokal starten

Einfach `index.html` im Browser öffnen – oder einen kleinen Webserver nutzen:

```bash
python3 -m http.server 8000
```

Danach [http://localhost:8000](http://localhost:8000) aufrufen.
