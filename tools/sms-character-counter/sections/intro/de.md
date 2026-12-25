## Wie viele Zeichen passen in eine SMS?

Füge einen Entwurf ein, um die Kodierung und geschätzte Segmentzahl zu sehen. Ein Handy kann mehrere Segmente als eine Nachricht anzeigen; dein Anbieter kann jedes Segment berechnen.

| Kodierung        | Eine SMS | Jedes Segment einer längeren SMS |
| ---------------- | -------: | -------------------------------: |
| GSM-7            |      160 |                              153 |
| Unicode (UTF-16) |       70 |                               67 |

Die Grenzen gelten für kodierte Einheiten. Bei längeren Nachrichten benötigt jedes Segment einen Header, damit das Handy die Teile zusammensetzen kann. 161 einfache englische Buchstaben ergeben zwei Segmente mit 145 freien Einheiten im zweiten.

## Warum Emoji oder typografische Anführungszeichen die Anzahl ändern

Die meisten englischen Buchstaben, Ziffern und Leerzeichen benötigen eine GSM-7-Einheit. Erweiterungszeichen wie `€`, `^`, `{` und `}` benötigen zwei. Nach 159 Wiederholungen von `A` führt `€` zu zwei Segmenten.

Ein Zeichen außerhalb von GSM-7 stellt den ganzen Entwurf auf Unicode um. Ersetzt du in einer englischen Nachricht mit 80 Zeichen den geraden Apostroph durch `’`, können zwei Segmente entstehen. Jedes chinesische Zeichen in `你好` benötigt eine UTF-16-Einheit. Das Emoji 🙂 benötigt zwei; ein verbundenes Emoji kann mehr benötigen.

Wähle ein aufgeführtes Zeichen, um sein erstes Vorkommen zu finden. Der Zähler zeigt bis zu sechs unterschiedliche Beispiele. Für versteckte Leerzeichen verwende [Unicode-Unsichtbarzeichen-Prüfer](/de/tools/unicode-invisible-character-checker/).

## Was die Schätzung berücksichtigt

Der Zähler hält Zeichen mit zwei Einheiten zusammen und zählt jeden Zeilenumbruch im Editor einmal. Er verwendet das GSM-Standardalphabet und zählt Unicode in UTF-16-Einheiten, wobei er jeweils einen Codepunkt in Segmente einfügt. Anbieter können verbundene Emoji anders behandeln, Satzzeichen ersetzen, Abmeldetext ergänzen oder andere Header verwenden. Prüfe die endgültige Nachricht vor einem Massenversand beim Anbieter.
