## Eine BibTeX-Datei in Excel oder Google Sheets öffnen

Exportieren Sie Ihre Bibliothek aus Zotero oder JabRef als UTF-8-Datei `.bib` oder verwenden Sie die Bibliografie eines LaTeX-Projekts. Legen Sie die Datei hier ab, prüfen Sie die Vorschau und laden Sie die CSV herunter. Importieren Sie sie mit einem Komma als Trennzeichen. Stellen Sie Kennungsspalten auf Text ein, damit führende Nullen erhalten bleiben.

Jeder Eintrag wird in der ursprünglichen Reihenfolge zu einer Zeile. Wiederholte Zitierschlüssel bleiben in getrennten Zeilen. Der Konverter läuft im Browser und akzeptiert Dateien bis 10 MiB und Tabellen bis zu einer Million Zellen.

## Was geschieht mit den BibTeX-Feldern?

Bei einem Eintrag, der mit `@article{parks2024,` beginnt, enthalten die ersten beiden Spalten `citation_key` mit dem Wert `parks2024` und `entry_type` mit dem Wert `article`. Feldnamen werden zu kleingeschriebenen Spaltenüberschriften. Ein Feld wie `author = {Lee, Kim and Costa, Ana}` wird zu einer Zelle mit **Lee, Kim and Costa, Ana**. Fehlende Felder bleiben leer.

Äußere Klammern oder Anführungszeichen einfacher Werte werden entfernt. Innere Klammern, LaTeX-Befehle, Makronamen und mit `#` verbundene Ausdrücke bleiben als Text erhalten. Der Konverter überspringt Kommentare, `@string`-Definitionen und `@preamble`-Blöcke. Er erweitert keine Makros und übernimmt keine Felder aus anderen Einträgen. Ein vorangestelltes Apostroph schützt Text, den eine Tabellenkalkulation als Formel behandeln könnte.

## Referenzen für eine Literaturübersicht sichten

Filtern Sie nach Jahr oder Schlüsselwörtern, ergänzen Sie eine Spalte für Auswahlentscheidungen und prüfen Sie wiederholte DOIs mit dem [CSV-Duplikatentferner](../csv-duplicate-remover/). Prüfen Sie vor der Weitergabe Notizen und Anhangspfade. Bewahren Sie die ursprüngliche Bibliografie für Zitate auf.

Für RIS-Exporte verwenden Sie den [RIS-zu-CSV-Konverter](../ris-to-csv-converter/). Für ein formatiertes Literaturverzeichnis verwenden Sie den [Bibliografie-Konverter](../bibliography-converter/).
