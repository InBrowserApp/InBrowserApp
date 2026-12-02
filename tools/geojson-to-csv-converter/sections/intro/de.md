## Eine GeoJSON-Attributtabelle als CSV exportieren

Öffne eine `.geojson`- oder `.json`-Datei oder füge ein GeoJSON-Feature oder eine FeatureCollection ein. Prüfe die Tabellenvorschau und lade eine UTF-8-CSV mit einer Zeile pro Objekt herunter. Der Konverter verwendet die Schlüssel in `properties` als Spalten. Geometrie und Objekt-IDs auf der obersten Ebene erscheinen in der Tabelle nur, wenn dieselben Angaben auch in `properties` enthalten sind.

## Spalten und Werte aller Objekte übernehmen

Der Konverter legt eine Spalte auch dann an, wenn das Attribut nur in einigen Objekten vorkommt. Fehlende oder als null angegebene Werte ergeben leere Zellen. Arrays und Objekte werden als JSON-Text in einer einzelnen Zelle gespeichert. Zeichenfolgen mit Kommas, Anführungszeichen oder Zeilenumbrüchen werden in Anführungszeichen gesetzt, damit sich die CSV als Tabelle öffnen lässt. Bei langen numerischen IDs bleiben alle Ziffern in der CSV-Datei erhalten.

## CSV in einer Tabellenkalkulation oder einem GIS öffnen

Verwende die CSV in Excel, LibreOffice, QGIS oder einem Skript zur Datenverarbeitung. Importiere Spalten mit IDs als Text, wenn du in der Tabellenkalkulation jede Ziffer erhalten möchtest. Die Vorschau zeigt die ersten Zeilen zur schnellen Kontrolle. Die Datei enthält alle Zeilen und wird in deinem Browser erstellt.

Wenn ein Eigenschaftsname oder Textwert wie eine Tabellenformel aussieht, stellt der CSV-Export standardmäßig einen Apostroph voran. Deaktiviere **Tabellenformeln als Text behandeln**, um den ursprünglichen Text zu exportieren.
