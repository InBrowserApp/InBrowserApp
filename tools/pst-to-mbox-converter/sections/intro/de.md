## Einen E-Mail-Ordner aus einer Outlook-PST-Datei in MBOX umwandeln

Wähle eine Outlook-Datendatei (`.pst`) aus oder ziehe sie in den Dateibereich. Wähle einen E-Mail-Ordner wie den Posteingang oder „Gesendete Elemente“ und klicke auf **Als MBOX exportieren**. Lade die fertige `.mbox`-Datei herunter. Die Datei enthält die Nachrichten, die direkt im ausgewählten Ordner liegen. Wähle jeden Unterordner, den du umziehen möchtest, einzeln aus und wiederhole den Export. Probiere es zuerst mit einem kleinen Ordner und prüfe den Import in deiner neuen E-Mail-App, bevor du die übrigen Ordner umziehst.

Wenn du erst eine PST-Datei erstellen musst, wähle im klassischen Outlook für Windows **Datei → Öffnen und exportieren → Importieren/Exportieren → In eine Datei exportieren → Outlook-Datendatei (.pst)**. Wähle den Ordner aus, den du sichern möchtest. Beziehe die Unterordner ein, wenn du sie später einzeln exportieren willst. Eine vorhandene PST-Sicherung kannst du direkt hier öffnen.

## Die MBOX-Datei in Apple Mail oder Thunderbird importieren

- Wähle in **Apple Mail** auf dem Mac **Ablage → Postfächer importieren** und dann **Dateien im mbox-Format**. Wähle die heruntergeladene Datei aus. In der Seitenleiste findest du die Nachrichten unter **Importiert** und kannst sie in das gewünschte Postfach verschieben.
- Installiere in **Thunderbird** das Add-on [ImportExportTools NG](https://addons.thunderbird.net/en-US/thunderbird/addon/importexporttools-ng/). Klicke unter **Lokale Ordner** mit der rechten Maustaste auf den Zielordner. Öffne das Menü des Add-ons und wähle den MBOX-Import.

Im [MBOX-Betrachter](../mbox-viewer/) kannst du die Nachrichten vor dem Import prüfen. Für einzelne E-Mail-Dateien kannst du [MBOX in EML umwandeln](../mbox-to-eml-converter/).

## Was beim E-Mail-Export erhalten bleibt

MBOX speichert mehrere Nachrichten in einer Datei. Der Konverter erstellt jede E-Mail aus den PST-Daten neu. Er übernimmt die gespeicherten Datumsangaben, sofern vorhanden, lesbaren Klartext und HTML sowie die mit der Nachricht gespeicherten Dateianhänge. Kontakte, Kalendereinträge und Aufgaben bleiben in der PST-Datei. Kategorien und Regeln verbleiben in Outlook. Der Export schreibt die gespeicherten Zeitstempel in UTC. Eingebettete Outlook-Elemente und Nachrichten, deren Text nur im RTF-Format vorliegt, können im Export unvollständig sein. Meldet der Konverter fehlende Inhalte, vergleiche den betreffenden Ordner mit dem Original, bevor du die exportierte Datei als Sicherung nutzt.

Der Browser liest die PST-Datei und erstellt die MBOX-Datei auf deinem Gerät. Ein vorhandenes Archiv kannst du ohne Anmeldung und ohne Outlook-Installation umwandeln. Beginne bei einem großen Archiv mit einem kleineren E-Mail-Ordner. Liegt nur eine OST-Datei aus dem Outlook-Cache vor, exportiere die Daten zuerst als PST aus Outlook.
