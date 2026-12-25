## Formeln in einer Excel-Arbeitsmappe finden

Wähle eine XLSX- oder XLSM-Datei, um Zellformeln einschließlich ausgeblendeter Arbeitsblätter aufzulisten. Beschränke die Liste auf ein Blatt oder suche nach Text wie `SUM(`, `#REF!` oder einer Zelladresse. Die Suche findet Teile der Formel oder Adresse. Sie verfolgt keine Abhängigkeiten.

Wenn ein Budget beispielsweise `1500` in `B4` zeigt, kannst du prüfen, ob `=SUM(B2:B3)` enthalten ist. Eine manuell eingegebene Summe erscheint nicht. Nutze den [Tabellenbetrachter](../xlsx-viewer/) für benachbarte Zellen oder [Excel-Arbeitsmappen vergleichen](../compare-excel-workbooks/) für Änderungen zwischen Versionen.

## Formel kopieren oder Treffer exportieren

Kopiere eine einzelne Formel mit führendem `=`. Beim Einfügen in eine Tabelle kann die Formel ausgeführt werden. Prüfe sie zuerst. Die CSV enthält alle Treffer, auch unterhalb der sichtbaren Liste. Formeltext erhält einen führenden Apostroph, damit er als Text geprüft werden kann.

## Gespeicherte Ergebnisse lesen

Die Arbeitsmappe bleibt im Browser. Das Werkzeug führt keine Makros aus und berechnet Formeln nicht neu. Gespeicherte Ergebnisse können fehlen oder veraltet sein. Berechne die Arbeitsmappe in Excel neu und speichere sie, um sie zu aktualisieren.

Formeln verwenden Funktionsnamen und Trennzeichen der Datei, die von deinen Excel-Einstellungen abweichen können. Gemeinsame Formeln werden rekonstruiert. Prüfe daher zitierten Text wie `"Q1"`, der einer Zelladresse ähnelt. Arrayformeln erscheinen möglicherweise nur in der Startzelle. Definierte Namen und Regeln der bedingten Formatierung sind nicht enthalten.
