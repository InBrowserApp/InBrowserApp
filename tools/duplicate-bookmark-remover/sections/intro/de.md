## So entfernst du doppelte Lesezeichen

Exportiere deine Lesezeichen im Lesezeichenmanager von Chrome, im Favoritenmenü von Edge oder in der Firefox-Bibliothek als HTML-Datei. Bewahre den Export als Sicherung auf. Öffne ihn hier, um mehrfach vorkommende URLs zu vergleichen und vor dem Herunterladen der neuen Datei die Titel und Ordner zu prüfen.

Standardmäßig bleibt in jedem Ordner das erste Lesezeichen mit derselben URL erhalten. Hast du die URL zweimal unter **Leseliste** und einmal unter **Arbeit** gespeichert, bleibt in beiden Ordnern je ein Eintrag. Beim Vergleich über alle Ordner hinweg bleibt insgesamt nur ein Eintrag. Für das erste und letzte Vorkommen zählt allein die Reihenfolge in der Datei, unabhängig vom Speicherdatum.

## Welche URLs gelten als Duplikate?

Das Tool dekodiert HTML-Entitäten, entfernt Leerraum am Anfang und Ende und vergleicht dann die vollständigen Adressen. Verschiedene Titel können auf dieselbe URL verweisen. Unterschiede bei Groß- und Kleinschreibung, Protokoll, abschließendem Schrägstrich, Abfrageparametern oder Fragmenten führen zu getrennten Einträgen. So bleiben `https://example.org/guide#setup` und `https://example.org/guide#faq` beide erhalten.

Unterstützt werden nur HTTP- und HTTPS-Lesezeichen ohne Anmeldedaten in der URL. Die neue Datei behält die Ordnerstruktur, die Reihenfolge der Links, die Titel und gültige Angaben zum Zeitpunkt des Hinzufügens bei. Bookmarklets, lokale Dateien, Symbole, Schlagwörter, Beschreibungen und Trennlinien entfallen. Prüfe vor der Verwendung, wie viele Links ausgeschlossen wurden.

## Bereinigte HTML-Datei importieren

Wähle im Browser die Option zum Importieren von Lesezeichen aus einer HTML-Datei. Beim Import kommen die Einträge meist zu den vorhandenen Lesezeichen hinzu. Teste den Import in einem separaten Profil, bevor du deine Hauptsammlung änderst. Das Tool kann in deinem Browser keine Lesezeichen bearbeiten oder löschen.

Für eine Tabellenansicht kannst du [Lesezeichen in CSV umwandeln](../bookmarks-to-csv-converter/). Mit dem [Lesezeichen-HTML-Generator](../bookmarks-html-generator/) erstellst du aus einer Liste von Webadressen eine Importdatei.
