## Ein Postfach in eine Tabelle exportieren

Wähle eine MBOX-Datei für einen durchsuchbaren Mailindex. Die Vorschau zeigt bis zu zehn Nachrichten. Lade die CSV herunter, um alle E-Mails nach Absender zu filtern oder Antworten mit einem bestimmten Betreff zu finden. Jede Nachricht erhält in Dateireihenfolge eine eigene Zeile, auch innerhalb derselben Unterhaltung.

- **Gmail** Entpacke das Google-Takeout-Archiv und wähle im Ordner Mail eine `.mbox`-Datei aus.
- **Thunderbird** Wähle für einen MBOX-Ordner die Datei mit einem Namen wie `Inbox`. Die zugehörige `Inbox.msf` ist nur ein Index.
- **Apple Mail** Öffne den exportierten `.mbox`-Ordner und wähle die Datei namens `mbox`.

## Was enthält die CSV-Datei?

Die fünf Spaltennamen sind in allen Sprachen gleich. `Date` bewahrt den Datumstext samt Zeitzone aus der Kopfzeile. `From` und `To` enthalten Namen und Adressen. `Subject` enthält den dekodierten Betreff. `Message-ID` hilft, Kopien derselben E-Mail zu erkennen. Fehlende Werte bleiben leer. Zwei Empfänger derselben Nachricht stehen in einer Zelle.

Importiere die Datei als UTF-8 mit Komma als Trennzeichen. Wähle das Textformat, damit Datumsangaben unverändert bleiben. Ein vorangestellter Apostroph schützt vor der Auswertung als Formel. Die CSV kann private Adressen und Betreffzeilen enthalten.

Vergleiche die Anzahl mit den einzelnen Nachrichten im Mailprogramm. Bei beschädigten Trennzeilen können Nachrichten fehlen. Pro Nachricht werden bis zu 64 KiB Kopfzeilen gelesen.

Nachrichtentexte und Anhänge fehlen im Export. Lies vollständige E-Mails im [MBOX-Viewer](../mbox-viewer/). Für einzelne EML-, EMLX- oder MSG-Dateien nutze den [E-Mail-zu-CSV-Konverter](../email-to-csv-converter/).
