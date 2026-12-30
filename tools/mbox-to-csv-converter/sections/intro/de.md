## Postfach in eine Tabelle exportieren

Wähle eine MBOX-Datei für einen durchsuchbaren Index deiner E-Mails. Die Vorschau zeigt bis zu zehn Nachrichten. Lade die CSV herunter, um das ganze Postfach nach Absender zu filtern oder Antworten mit bestimmtem Betreff zu finden. Jede Nachricht erhält eine eigene Zeile in Dateireihenfolge, auch innerhalb einer Unterhaltung.

- **Gmail:** Entpacke das Google-Takeout-Archiv und wähle eine `.mbox`-Datei im Ordner Mail.
- **Thunderbird:** Wähle für einen MBOX-Ordner die Datei beispielsweise namens `Inbox`. Die zugehörige `Inbox.msf` ist nur ein Index.
- **Apple Mail:** Öffne den exportierten `.mbox`-Ordner und wähle die Datei `mbox`.

## Was die CSV enthält

Die fünf Spaltennamen bleiben in allen Sprachen gleich. `Date` behält den Headertext und seine Zeitzone. `From` und `To` enthalten Namen und Adressen. `Subject` enthält den dekodierten Betreff und `Message-ID` hilft beim Erkennen von Kopien. Fehlende Werte bleiben leer. Bei zwei Empfängern stehen beispielsweise beide in einer Zelle.

Importiere die Datei als UTF-8 mit Komma als Trennzeichen. Wähle Textspalten, um Datumsangaben unverändert zu erhalten. Ein Apostroph schützt Text, der als Tabellenformel gelesen werden könnte. Die CSV kann weiterhin private Adressen und Betreffzeilen offenlegen.

Nachrichtentexte und Anhänge fehlen. Für die vollständige E-Mail nutze den [MBOX Viewer](../mbox-viewer/). Für einzelne EML-, EMLX- oder MSG-Dateien nutze den [Email to CSV Converter](../email-to-csv-converter/).
