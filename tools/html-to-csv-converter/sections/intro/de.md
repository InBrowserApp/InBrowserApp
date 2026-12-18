## Tabelle aus einer Webseite extrahieren

Kopiere die Tabelle im Browser und füge sie in das Quellfeld ein. Enthält die Zwischenablage HTML, verwendet der Konverter dieses Markup. Siehst du nur Klartext, kopiere das `<table>`-Element aus dem Seitenquelltext oder öffne eine gespeicherte UTF-8-HTML-Datei. Eine Webadresse allein lädt die Seite nicht.

Wähle bei mehreren Tabellen eine aus. Die Vorschau zeigt bis zu 10 Zeilen. Kopiere oder lade die gesamte gewählte Tabelle einschließlich Kopfzeilen herunter. Der Download enthält eine UTF-8-Byte-Reihenfolgemarkierung, damit Tabellenprogramme fremdsprachigen Text erkennen.

## So werden Tabellenzellen zu CSV-Feldern

Jedes `<tr>` wird zu einer Zeile. Eine Zelle mit `Tea, green`, gefolgt von der Menge `2`, ergibt `"Tea, green","2"`. Doppelte Anführungszeichen innerhalb eines Werts werden verdoppelt. Zeilenumbrüche durch `<br>` bleiben im zitierten Feld. Im [CSV-Editor](/de/tools/csv-editor/) kannst du einzelne Werte prüfen oder ändern.

Eine verbundene Zelle behält ihren Text oben links. Andere von `rowspan` oder `colspan` belegte Positionen bleiben leer. Kurze Zeilen werden mit leeren Feldern aufgefüllt. Verschachtelte Tabellen werden separat aufgeführt; ihr Text wird aus der übergeordneten Tabelle ausgeschlossen.

## Was wird exportiert?

Der Konverter liest die HTML-Struktur lokal. Er führt keine Skripte aus, lädt keine Bilder und wendet kein CSS an. Elemente mit dem Attribut `hidden` werden übersprungen. Bei Links wird der Text übernommen. Farben, Formeln und interaktive Steuerelemente werden nicht nachgebildet.

Werte, die wie Tabellenformeln aussehen, erhalten einen führenden Apostroph. Prüfe nicht vertrauenswürdige Daten vor dem Öffnen und importiere Kennungen als Text, um führende Nullen zu erhalten. Für die Umkehrung nutze [CSV in HTML-Tabelle umwandeln](/de/tools/csv-to-html-table-converter/).
