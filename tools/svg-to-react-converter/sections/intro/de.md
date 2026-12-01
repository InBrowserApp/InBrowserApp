## SVG-Code in eine React-Komponente umwandeln

Füge SVG-Code aus einem Design-Tool ein oder öffne eine `.svg`-Datei. Probiere das Beispiel aus, um zu sehen, wie der Konverter einen Farbverlauf und einen Pfad mit Kontur in React-Code überträgt. `viewBox`, Formen und Definitionen wie Farbverläufe, Masken und Beschneidungspfade bleiben erhalten. Der Konverter verwendet React-Attributnamen wie `className`, `strokeWidth` und `fillRule` und fasst Inline-CSS-Deklarationen in einem `style`-Objekt zusammen.

## JSX oder TSX wählen und die Komponente verwenden

Gib der Komponente einen Namen wie `ArrowIcon`. Wähle JSX für JavaScript oder TSX für TypeScript mit typisierten SVG-Props. Kopiere den Code oder lade ihn als `.jsx`- oder `.tsx`-Datei herunter. Die Komponente ist der Standardexport. Importiere sie in dein React-Projekt und übergib Props wie `className`, `width`, `height` oder `aria-label` an das äußere SVG-Element. Der Code verwendet den modernen JSX-Transform.

## Stile und Verweise im SVG prüfen

Die Umwandlung findet in deinem Browser statt. In der Vorschau wird das SVG als Bild angezeigt. Externe Schriftarten und Bilder können dabei fehlen. Skripte, Inline-Event-Handler, Editor-Metadaten und in `foreignObject` eingebettetes HTML werden aus der Komponente entfernt. Lokale IDs und CSS-Selektoren bleiben unverändert. Verwende eindeutige Namen, wenn mehrere SVGs auf einer Seite dieselben IDs oder Selektoren verwenden oder wenn du mehrere Instanzen einer Komponente mit IDs renderst.
