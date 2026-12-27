## Einen Festbreitenbericht in Spalten teilen

Eine Festbreitendatei speichert jedes Feld an einer bekannten Position. Namen können Leerzeichen enthalten und fehlende Werte eine ganze Spalte mit Füllzeichen belegen. Nutze die Feldbreiten des Datensatzlayouts, um Zeilen ohne Rätselraten zu teilen.

Füge Datensätze ein oder öffne eine UTF-8-Datei. Gib Breiten in Zeichen einschließlich Füllzeichen ein. Bei `4,12,*` belegt das erste Feld Zeichen 1 bis 4, das zweite 5 bis 16 und das letzte alles ab Position 17.

## Beispiel mit Komma im Namen

Nach dem Entfernen äußerer Leerzeichen sieht das CSV-Ergebnis so aus.

```text
0007Lee, Sam    West
0012Ana Cruz    North
```

```csv
0007,"Lee, Sam",West
0012,Ana Cruz,North
```

Der Konverter setzt Felder mit Kommas in Anführungszeichen und verdoppelt enthaltene doppelte Anführungszeichen. Deaktiviere das Trimmen, um Füllzeichen zu behalten. Leerzeilen werden übersprungen. Kurze Zeilen behalten vorhandenen Text und fehlende Felder bleiben leer. Ist ein Datensatz zu lang, ändere die Breiten oder ergänze vor dem Export eine letzte Platzhalterspalte.

## Dateiaufbau prüfen

Breiten zählen Unicode-Codepunkte. Ein breites Zeichen kann zwei Bildschirmpositionen belegen und ein kombiniertes Akzentzeichen einen zusätzlichen Codepunkt. Bytebasierte Layouts können andere Grenzen ergeben. Für ältere Kodierungen nutze zuerst den [Textkodierungs-Konverter](/de/tools/text-encoding-converter/). Für tabulatorgetrennte Daten nutze den [CSV-Trennzeichenkonverter](/de/tools/csv-delimiter-converter/).

Die Umwandlung läuft lokal. Tabellenprogramme können führende Nullen entfernen oder Formeln ausführen. Importiere Kennungen und nicht vertrauenswürdige Felder als Text. Mit dem [CSV-Editor](/de/tools/csv-editor/) prüfst du die umgewandelten Datensätze.
