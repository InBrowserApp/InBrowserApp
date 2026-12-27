## Ladeindikator für eine Webseite erstellen

Wähle einen rotierenden Ring, pulsierende Punkte oder bewegte Balken. Stelle die Breite in Pixeln und die Dauer eines Zyklus in Millisekunden ein. Eine kürzere Dauer beschleunigt die Animation. Probiere **24 px und 900 ms** für einen kompakten Indikator neben „Änderungen werden gespeichert…“.

Prüfe mit dem dunklen Hintergrund, wie die Farbe auf einer anderen Fläche wirkt. Hintergrund und Pausensteuerung bleiben im Generator. Nur die Farbe des Indikators wird ins CSS übernommen. Der Text erbt seine Farbe von deiner Seite. [Prüfe seinen Kontrast](/de/tools/color-contrast-checker/) zum tatsächlichen Hintergrund.

## HTML und CSS einfügen

Füge das CSS in dein Stylesheet und das HTML an der Stelle ein, an der der Status erscheinen soll. Die Animation nutzt CSS-Keyframes und benötigt weder eine JavaScript-Bibliothek noch eine Bilddatei. Deine Anwendung steuert, wann der Status erscheint und wann er entfernt oder durch ein Ergebnis ersetzt wird.

Der Ring dreht sich einmal pro Zyklus. Punkte und Balken nutzen drei Elemente mit versetzten Verzögerungen. Für verschiedene Designs auf einer Seite gib jedem Satz von Klassen und Keyframes eigene Namen und aktualisiere die Verweise. Mit dem [CSS-Animationsgenerator](/de/tools/css-animation-generator/) kannst du einen eigenen Übergang zwischen zwei Zuständen erstellen.

## Lademeldung auch ohne Bewegung verständlich halten

Das erzeugte HTML nutzt `role="status"` für einen Live-Bereich, dessen Aktualisierungen die laufende Sprachausgabe nicht unterbrechen, und `aria-hidden="true"` für die dekorative Form. Für zuverlässige Ansagen platziere zunächst einen leeren Statusbereich auf der Seite und aktualisiere seinen Inhalt beim Start des Vorgangs. Wiederhole die Meldung nicht bei jedem Animationszyklus.

Die Animation läuft nur, wenn `prefers-reduced-motion: no-preference` zutrifft. Bei reduzierter Bewegung bleibt die Form stehen und die Meldung sichtbar. Verwende einen Ladeindikator, wenn der verbleibende Aufwand unbekannt ist. Ist der abgeschlossene Prozentsatz bekannt, kann ein beschriftetes `<progress>`-Element hilfreicher sein.
