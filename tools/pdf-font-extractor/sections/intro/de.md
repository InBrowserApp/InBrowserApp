## Schriftarten aus einem PDF extrahieren

Wähle ein PDF, um eingebettete Schriftprogramme in Seitenressourcen und verschachtelten Formularen zu finden. Lade eine Datei herunter oder speichere mehrere zusammen als ZIP. Das Werkzeug liest das PDF lokal, ohne seine Schriften zu installieren oder darzustellen. Extrahiere oder verwende eine Schrift nur, wenn Lizenz und Berechtigungen es erlauben.

Beispielsweise können zwei Seiten auf dieselbe eingebettete Schrift verweisen. Für diesen gemeinsamen Stream erhältst du eine Datei. Separate Streams mit demselben Schriftnamen erhalten unterschiedlich nummerierte Dateinamen, damit sie sich im ZIP nicht überschreiben.

## Was bedeutet ein Teilmengenpräfix?

Ein Name wie `ABCDEF+ExampleSans` deutet auf eine Teilmenge hin. Beim Export wurden möglicherweise nur die zur Darstellung nötigen Glyphen gespeichert. Das Extrahieren stellt weder fehlende Buchstaben noch die ursprüngliche Zeichenzuordnung wieder her. Auch eine Datei ohne Präfix kann unvollständig sein.

- **TrueType und OpenType** verwenden `.ttf` oder `.otf`. Ein PDF kann Tabellen auslassen, die Desktop-Anwendungen benötigen. Untersuche eine vertrauenswürdige Datei mit dem [Schriftdatei-Viewer](../font-file-viewer/).
- **CFF und Type 1** werden als rohe `.cff`- und `.type1`-Daten für Spezialwerkzeuge gespeichert, nicht in OpenType umgewandelt oder als PFB verpackt.

## Warum fehlen manche Schriftarten?

Ein PDF kann auf Schriften auf dem Gerät des Lesers verweisen, Buchstaben als Pfade zeichnen oder einen Scan enthalten. Type-3-Schriften definieren Glyphen durch PDF-Zeichenbefehle und besitzen keine separate Schriftdatei. Prüfe Seitenverweise und Einbettungsstatus mit dem [PDF-Schriftartenprüfer](../pdf-font-checker/). Um stattdessen Wörter zu kopieren, nutze den [PDF-Textextraktor](../pdf-text-extractor/).

Der Extraktor unterstützt unkomprimierte und Flate-komprimierte Schriftstreams. Er überspringt nicht unterstützte Kodierungen und öffnet keine verschlüsselten PDFs. Die Grenzen sind 32 MiB pro PDF, 2.000 Seiten, 200 verschiedene Schriftstreams und insgesamt 64 MiB dekodierte Schriftdaten.
