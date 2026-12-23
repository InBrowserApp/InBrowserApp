## CSV in XML umwandeln

Füge einen Tabellenbereich ein oder öffne eine UTF-8-CSV- oder TSV-Datei. Prüfe das erkannte Trennzeichen anhand der Vorschau. Lass die Kopfzeilenoption aktiviert, wenn die erste Zeile Spaltennamen enthält. Andernfalls wird sie zu Daten und die Spalten heißen `column1`, `column2` und so weiter.

Das Wurzelelement umschließt das Dokument. Jede Datenzeile wird ein Kindelement. Für einen Produktkatalog ändere `rows` in `catalog` und `row` in `product`. Bei der Kopfzeile `sku,title` erzeugt der Datensatz `001,"Tea & coffee, 2 kg"` dieses XML.

```xml
<catalog>
  <product>
    <sku>001</sku>
    <title>Tea &amp; coffee, 2 kg</title>
  </product>
</catalog>
```

## Was passiert mit ungewöhnlichen Spaltennamen?

Eindeutige Kopfzeilen wie `sku` werden Elementnamen. Ist eine Kopfzeile leer, wiederholt oder außerhalb der unterstützten Namensregeln, verwendet jeder Wert ein Feldelement, etwa `<field name="Unit price">12.50</field>`. So bleiben Schreibweise und Spaltenreihenfolge erhalten. Benenne Kopfzeilen im [CSV-Editor](/de/tools/csv-editor/) um, wenn dein Import bestimmte Tags verlangt.

## Einen Import vorbereiten

Werte bleiben Text. Leere Zellen erzeugen leere Elemente. Setze Felder mit Trennzeichen oder Zeilenumbrüchen in Anführungszeichen und verdopple Anführungszeichen darin. Leerzeilen werden übersprungen. Jeder Datensatz benötigt dieselbe Feldanzahl.

Die Umwandlung läuft lokal. Die Eingabe ist auf 256 KiB, 100 Spalten und 50.000 Zellen begrenzt; die XML-Ausgabe auf 2 MiB. Prüfe ein benötigtes Schema mit dem [XML-Schema-Validator](/de/tools/xml-schema-validator/). Für Zeilen aus einem vorhandenen Dokument nutze [XML in CSV](/de/tools/xml-to-csv-converter/).
