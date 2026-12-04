## Eine Arrow- oder Feather-Datei öffnen

Wähle **Datendatei öffnen** oder ziehe eine `.arrow`- oder `.feather`-Datei auf die Ansicht. Apache Arrow IPC-Dateien und -Streams werden unterstützt. Feather v2 verwendet dasselbe Arrow IPC-Dateiformat. Die Ansicht liest unkomprimierte Daten sowie mit LZ4 oder Zstandard komprimierte Daten. Wenn du eine Feather-v1-Datei hast, speichere sie in dem Programm, mit dem sie erstellt wurde, als Feather v2.

## Zeilen durchsuchen und das Schema lesen

Unter **Daten** kannst du mit den Seitensteuerelementen durch die Datensätze blättern. Wähle eine Zelle aus, um ihren vollständigen Wert zu sehen, einschließlich langer Texte, Listen und verschachtelter Datensätze. Die Tabelle zeigt fehlende Werte als `null` an. Unter **Schema** kannst du den Datentyp jeder Spalte prüfen, den eingerückten Feldern verschachtelter Typen folgen und sehen, ob ein Feld Nullwerte enthalten darf.

## Zahlen und Zeitstempel lokal prüfen

Die Ansicht erhält alle Ziffern von 64-Bit-Ganzzahlen und Dezimalzahlen. Zeitstempel mit Zeitzone werden in UTC angezeigt; die ursprüngliche Zeitzone und die Genauigkeit stehen im Schema. Die Datei wird in einem Browser-Worker auf deinem Gerät dekodiert. Wie groß die Datei sein darf, hängt vom verfügbaren Speicher deines Browsers ab.
