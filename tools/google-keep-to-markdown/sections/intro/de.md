## Google-Keep-Notizen mit Google Takeout exportieren

Wähle in Google Takeout alle Produkte ab, wähle Keep und fordere einen ZIP-Export an. Lade das Archiv herunter und öffne es hier. Du kannst auch einzelne JSON-Dateien aus dem entpackten Keep-Ordner auswählen. Das ZIP ist die beste Wahl, wenn deine Notizen Bilder oder Sprachaufnahmen enthalten.

Suche nach dem Titel, um eine Notiz zu prüfen, und kopiere dann das Markdown oder lade eine `.md`-Datei herunter. Lade das ZIP für die gesamte Auswahl herunter. Die Suche ändert nur die Vorschau. Die Dateien werden lokal in deinem Browser verarbeitet.

## Was das Markdown enthält

Jede Notiz erhält einen nummerierten Dateinamen, damit Notizen mit gleichem Titel getrennt bleiben. Der Titel wird zur Überschrift. Ein abgehakter Eintrag wird zu `- [x] Einpacken`, ein offener zu `- [ ] Einpacken`. Die Checkliste behält die Reihenfolge aus dem JSON-Export. Labels, verfügbare Daten in UTC sowie der Status angepinnt oder archiviert stehen im YAML-Frontmatter.

Archivierte Notizen sind enthalten. Notizen im Papierkorb und nicht lesbare Datensätze werden übersprungen. Der Konverter verwendet Klartext und Checklisten. Formatierungen, Erinnerungen, Mitwirkende und Freigabeberechtigungen werden nicht übertragen.

## Dateien nach Obsidian verschieben

Entpacke das heruntergeladene ZIP in einen Ordner deines Vaults. Belasse den Ordner `media` neben den Markdown-Dateien, damit relative Links funktionieren. Unterstützte Bilder und Audioaufnahmen müssen im selben Archivordner wie ihre Notiz liegen. Eine einzelne JSON-Datei enthält Verweise auf Anhänge, aber nicht deren Inhalt.

Prüfe die Anzahlen, bevor du Originale löschst. Wenn Anhänge fehlen, suche in den anderen Teilen deines Takeout-Exports. Nach dem Umorganisieren von Ordnern kannst du den [Markdown Local Link Checker](../markdown-local-link-checker/) verwenden oder eine Notiz mit der [Markdown-Vorschau](../markdown-previewer/) prüfen.
