## So extrahierst du Links aus einem Text

Füge einen Chatverlauf, einen Newsletter oder Notizen im Markdown-Format in das Feld **Ausgangstext** ein. Die Webadressen erscheinen in der Reihenfolge, in der sie im Text stehen, jeweils eine pro Zeile. Die Suche läuft in deinem Browser, ohne die Links zu öffnen. Wenn du den Text bearbeitest, wird die Liste sofort aktualisiert.

Mit **Beispiel laden** kannst du es ausprobieren. Aus `Lies [die Anleitung](https://example.org/guide).` wird `https://example.org/guide`. Dieselbe Adresse am Ende des Beispiels zählt als weiterer Treffer. Ist **Duplikate entfernen** aktiviert, erscheint nur der erste Treffer für jede Adresse in der Liste. Schalte die Option aus, wenn du alle Vorkommen behalten möchtest, etwa um zu prüfen, wie oft eine Quelle genannt wird.

## Welche Adressen werden erkannt?

Die Suche erfasst Adressen, die mit `http://`, `https://` oder `www.` beginnen. E-Mail-Adressen, relative Pfade wie `/guide` und reine Domainnamen wie `example.org` bleiben außen vor. Achte beim Kopieren von einer Webseite darauf, die Adresse selbst mitzukopieren. Der Linktext „Weiterlesen“ allein enthält keine URL.

Satzzeichen rund um einen Link und schließende Klammern ohne passende öffnende Klammer werden normalerweise weggelassen. Klammerpaare innerhalb einer URL wie `https://example.org/wiki/Paris_(Texas)` bleiben erhalten. Bei reinem Text ist das Ende eines Links manchmal unklar. Falls ein Punkt oder Fragezeichen am Ende zur Adresse gehört, vergleiche den Eintrag vor der Verwendung mit dem Ausgangstext.

## Links kopieren oder als Textdatei speichern

Mit **Kopieren** übernimmst du die angezeigte Liste in die Zwischenablage und kannst sie in eine Tabelle oder ein Dokument einfügen. Mit **TXT speichern** lädst du dieselbe Liste als UTF-8-Textdatei herunter. Der Ausgangstext bleibt in beiden Fällen unverändert.

Schreibweise, Query-Parameter und Fragmente bleiben erhalten. So enthält `www.example.org/news?id=7#today` weiterhin die Artikel-ID und den Verweis auf den Abschnitt. Unterschiede bei Groß- und Kleinschreibung, Parametern oder einem abschließenden Schrägstrich führen zu getrennten Einträgen.

Mit [Tracking-Parameter aus URLs entfernen](/de/tools/url-tracking-cleaner/) kannst du Kampagnenparameter aus Links mit `http://` oder `https://` entfernen. Einträge, die direkt mit `www.` beginnen, bleiben dabei unverändert. Eine einzelne vollständige URL kannst du mit dem [URL-Parser und -Builder](/de/tools/url-parser-builder/) untersuchen.
