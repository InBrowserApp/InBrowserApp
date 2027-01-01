## Spotify-Playlists als CSV exportieren

Melde dich bei Spotify an und fordere in den Datenschutzeinstellungen unter **Deine Daten herunterladen** das Paket **Kontodaten** an. Sobald der Download bereitsteht, öffne die ZIP-Datei hier. Hast du sie bereits entpackt, wähle alle Playlist-Dateien desselben Downloads gemeinsam aus, etwa `Playlist1.json` und `Playlist2.json`. Weder der Link zu einer öffentlichen Playlist noch eine Datei mit dem Streamingverlauf enthält die benötigten Exportdaten.

Wähle alle Playlists oder eine einzelne Liste aus und lade die CSV-Datei herunter. Sie enthält die Metadaten zum Zeitpunkt des Exports, aber keine Audiodaten. In Spotify ändert sich nichts. Deine Dateien werden lokal verarbeitet. Prüfe Playlist-Namen und Titel, bevor du die Tabelle weitergibst.

## So bleibt die Reihenfolge der Playlist erhalten

Jeder Eintrag bekommt eine eigene Zeile, auch wenn ein Titel mehrfach vorkommt. Steht ein Titel an erster und vierter Stelle, bleiben beide Positionen erhalten. Um nach dem Sortieren die ursprüngliche Reihenfolge wiederherzustellen, sortiere numerisch zuerst nach `playlist_number` und dann nach `position`. Die Playlist-Nummer unterscheidet gleichnamige Listen innerhalb dieser Umwandlung.

Die Datei enthält, soweit vorhanden, Titel, Künstler oder Podcast-Namen, Alben, das Datum des Hinzufügens und Spotify-URIs. Bei älteren Exporten und lokalen Titeln können Angaben fehlen. Die entsprechenden Felder bleiben leer. Ein unbekannter Eintrag behält seine Position und erhält den Typ `unknown`. Leere Playlists erzeugen keine Zeilen. Was du tatsächlich gehört hast, siehst du mit [Spotify-Hörverlauf als CSV](/de/tools/spotify-history-to-csv/).

## Datei in Excel oder Google Tabellen öffnen

Werden die Spalten nicht automatisch getrennt, importiere die Datei als UTF-8 mit Komma als Trennzeichen. Ein vorangestellter Apostroph schützt Text, den die Tabellenkalkulation als Formel ausführen könnte. Um zu zählen, wie oft ein Titel in allen Playlists vorkommt, gruppiere nach `spotify_uri` und schließe leere Werte aus. Mit [CSV in XLSX umwandeln](/de/tools/csv-to-xlsx-converter/) speicherst du die Tabelle als Arbeitsmappe.
