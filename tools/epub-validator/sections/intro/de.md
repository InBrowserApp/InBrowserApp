## Ein EPUB vor dem Teilen oder Veröffentlichen prüfen

Wähle eine `.epub`-Datei aus oder ziehe sie in das Ablagefeld, um Aufbau und Inhalt im Browser zu prüfen. Der Validator unterstützt EPUB 2 und EPUB 3 und prüft den ZIP-Container, die Paketmetadaten, die Lesereihenfolge, die Navigation und Verweise auf Ressourcen wie Bilder. So kannst du auch ein unveröffentlichtes Manuskript prüfen, ohne es hochzuladen.

## Den Prüfbericht lesen

Beginne mit den schwerwiegenden Fehlern und den übrigen Fehlern. Sieh dir danach die Warnungen an. Zu jeder Meldung gehören ein Code und eine Beschreibung sowie, soweit ermittelbar, die betroffene Datei und die Zeilen- und Spaltennummer. Die Diagnosemeldungen sind auf Englisch. Verweist eine Meldung etwa auf eine Bildreferenz in `chapter.xhtml`, kannst du das Kapitel öffnen und den Pfad zur Bilddatei prüfen.

Lade den vollständigen JSON-Bericht herunter, um ihn etwa mit dem Lektorat zu teilen oder deine Prüfungen zu dokumentieren. Wenn du die Fehler in deinem E-Book-Editor behoben hast, prüfe die überarbeitete Datei über **Weiteres EPUB prüfen**.

## Ein EPUB für den Vertrieb vorbereiten

Ein Bericht ohne Beanstandungen ist ein guter erster Anhaltspunkt. Dieses Tool verwendet die Browserimplementierung EPUBCheck-TS. Führe für eine formale Konformitätsprüfung das [offizielle EPUBCheck des W3C](https://www.w3.org/publishing/epubcheck/) aus und beachte die Anforderungen deiner Vertriebsplattform. Bei der Validierung geht es um das EPUB-Format. Öffne das E-Book im [EPUB-Reader](/de/tools/epub-reader/), um Layout und Lesereihenfolge zu prüfen. Prüfe die Barrierefreiheit separat.
