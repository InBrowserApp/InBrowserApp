## Foto-Metadaten in eine Tabelle exportieren

Wähle mehrere Originalfotos aus oder lege sie gemeinsam ab. Prüfe die Tabelle, entscheide über GPS-Koordinaten und lade die UTF-8-CSV herunter. Jede Datei erhält in Auswahlreihenfolge eine eigene Zeile, auch bei gleichen Dateinamen. Filtere in Excel oder einer anderen Tabellenkalkulation nach Kameramodell oder sortiere nach Aufnahmedatum.

## Kameraeinstellungen in der CSV lesen

Das Aufnahmedatum stammt aus dem EXIF-Tag `DateTimeOriginal`. Die Kamerazeit `2025:04:12 16:30:00` wird ohne Zeitzonenumrechnung als `2025-04-12 16:30:00` ausgegeben. Änderungsdaten der Datei werden nie ersatzweise verwendet.

Die Belichtungszeit steht in Sekunden. Aus 1/250 s wird `0.004`. Ein Foto mit f/2.8 und 50 mm Brennweite hat die Blendenzahl `2.8` und die Brennweite `50`. Hersteller, Modell, Objektiv, ISO und Dateigröße in Byte stehen in eigenen Spalten.

## Warum sind manche Zellen leer?

Einem lesbaren Bild können einige oder alle ausgewählten Tags fehlen. Screenshots und Messenger lassen EXIF-Daten häufig weg. Eine unlesbare Datei kann beschädigt sein oder ein nicht unterstütztes Format haben. Beide bleiben in der CSV, damit du die Liste mit den Originalen vergleichen kannst. Für Details zu einer Datei nutze den [EXIF-Betrachter](../exif-viewer/).

Koordinaten sind standardmäßig ausgeschlossen. Aktiviere sie nur, wenn du die aufgezeichneten Orte teilen möchtest. Die CSV verwendet Dezimalgrad und negative Werte für Süden und Westen. Prüfe vor dem Teilen auch Dateinamen und Aufnahmezeiten. Um Metadaten aus den Fotos selbst zu entfernen, nutze den [Bild-Metadatenentferner](../image-metadata-cleaner/).
