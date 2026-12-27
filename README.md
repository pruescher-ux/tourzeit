# Tourzeit

Berechnet aus den eigenen Strava-Aktivitäten, wie lange eine geplante Tour dauert: netto (Fahr- oder Gehzeit), brutto (mit Pausen) und als realistische Spanne.

**App öffnen:** https://pruescher-ux.github.io/tourzeit/

## Benutzen

1. Auf strava.com unter „Einstellungen“ und „Mein Konto“ den Download der eigenen Daten anfordern.
2. Die ZIP-Datei oder die `activities.csv` daraus in der App auswählen.
3. Distanz und Höhenmeter eingeben, Rad oder Sportart wählen.

Deutsche und englische Exporte werden automatisch erkannt. Bei anderen Sprachen schlägt die App die Zuordnung der Spalten vor.

## Datenschutz

Die Datei wird nur im Browser ausgewertet. Es gibt keinen Server, und die Content-Security-Policy der Seite (`connect-src 'none'`) verbietet Verbindungen nach außen. Gespeichert wird nur auf Wunsch und nur im eigenen Browser.

## Rechenweg

- Eine robuste, gewichtete Regression ermittelt die Zeit pro Kilometer und pro Höhenmeter. Ähnliche und neuere Touren zählen mehr (Halbwertszeit 270 Tage), Ausreißer kaum.
- Rad und Laufen: Netto kommt aus der Bewegungszeit, die Pause aus dem gewichteten Median vergleichbarer Touren.
- Wandern und Skitour: Strava wertet langsames Gehen oft als Pause. Deshalb wird die Gesamtzeit prognostiziert und ein einstellbarer Pausenanteil abgezogen (Vorgabe 15 %).
- Zwei Spannen: Jede zweite vergleichbare Tour (25. bis 75. Perzentil) und acht von zehn (10. bis 90. Perzentil).
- Mit einer geplanten Pause entfällt deren Streuung, die Spanne wird deutlich enger. Das Tempo grenzt auf das schnellste oder langsamste Drittel ein.
- Treffsicherheit: Die letzten 40 Touren werden nachträglich prognostiziert, jeweils nur mit den Touren davor.
- Nicht verwendet werden manuelle Einträge, sehr kurze Aktivitäten, Aktivitäten ohne Höhenmeter und unmögliche Geschwindigkeiten.

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html`, `styles.css` | Seite und Gestaltung |
| `app.js` | Oberfläche, Texte (Deutsch/Englisch), Datei-Upload |
| `engine.js` | Einlesen und Prognose, läuft auch in Node |

Die App hat keinen Build-Schritt und keine Abhängigkeiten. Tourzeit ist ein privates Projekt und gehört nicht zu Strava.
