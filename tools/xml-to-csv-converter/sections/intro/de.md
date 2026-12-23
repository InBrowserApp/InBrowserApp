## XML-Datensätze in Tabellenzeilen umwandeln

Füge XML ein oder öffne eine UTF-8-Datei. Der Konverter schlägt ein wiederholtes Element vor. Prüfe Pfad und Trefferzahl, wähle Komma, Semikolon oder Tabulator und lade das Ergebnis herunter. Die Verarbeitung bleibt im Browser.

Bei zwei `<item>`-Elementen innerhalb von `<catalog>` ergibt `/catalog/item` beispielsweise zwei Zeilen. Ein Eintrag wie `<item id="007"><name>Tea</name></item>` erzeugt `item/@id` und `item/name` mit den Werten `007` und `Tea`. Importiere die ID-Spalte als Text, um führende Nullen zu erhalten.

## Wie werden verschachtelte XML-Felder behandelt?

- Elementnamen bilden durch `/` getrennte Pfade. Attribute beginnen mit `@`. Namensraumpräfixe bleiben erhalten; Namensraumdeklarationen entfallen.
- Wiederholte Felder erhalten getrennte Spalten wie `item/tag` und `item/tag[2]`. Fehlende Werte und leere Felder erscheinen als leere Zellen. Die Spalten folgen der Reihenfolge des ersten Auftretens.
- Ein tieferes Zeilenelement schließt übergeordnete und benachbarte Elemente aus. So ergibt `/catalog/item/tag` eine Zeile pro Tag ohne Artikel-ID.

## Was vor dem Öffnen der CSV prüfen?

Felder mit Trennzeichen, Anführungszeichen oder Zeilenumbrüchen werden automatisch zitiert. Für Werte, die als Tabellenformeln ausgeführt werden könnten, bietet der Konverter einen standardmäßig aktivierten Apostroph an. Lass ihn bei unbekannten Daten aktiviert.

CSV eignet sich am besten für gleichförmige Datensätze. Es kann weder die Reihenfolge von mit Kindelementen gemischtem Text erhalten noch fehlende von leeren Werten unterscheiden. Für hierarchische Daten nutze [XML in JSON umwandeln](/de/tools/xml-to-json-converter/). Bearbeite die Tabelle im [CSV-Editor](/de/tools/csv-editor/).
