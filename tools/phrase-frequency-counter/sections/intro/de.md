## Wiederholungen im Text finden

Füge einen Entwurf oder Antworten aus einer Umfrage ein. Mit zwei Wörtern pro Gruppe findest du wiederkehrende Paare wie **schnelle Lieferung**. Wähle eins für die Häufigkeit einzelner Wörter oder drei bis fünf für längere Ausdrücke. Mit dem Filter findest du Wortgruppen, die ein bestimmtes Wort oder einen Wortteil enthalten. Alle Treffer lassen sich als UTF-8-CSV-Datei herunterladen.

Der Text darf höchstens 50.000 UTF-16-Codeeinheiten enthalten. Manche Zeichen, etwa viele Emojis, zählen doppelt.

## Wie werden Anzahl und Anteil berechnet?

Eine Folge aufeinanderfolgender Wörter heißt **N-Gramm**. Zwei Wörter bilden ein Bigramm, drei ein Trigramm. Das Zählfenster rückt jeweils um ein Wort weiter. Dadurch können sich die Gruppen überschneiden.

So enthält **rot blau rot blau** drei Paare. **rot blau** kommt zweimal vor und **blau rot** einmal. Das entspricht **66,67 %** und **33,33 %**. Grundlage bleibt auch nach dem Filtern die Gesamtzahl der Vorkommen bei der gewählten Länge. Bei gleicher Häufigkeit entscheidet, welche Gruppe zuerst im Text vorkommt.

## Was zählt als Wort?

Der Browser erkennt Wörter anhand der Seitensprache. Zahlen zählen mit. Ein Zeilenumbruch oder ein eigenständiges Satzzeichen beendet die Folge. Antworten aus verschiedenen Zeilen bilden deshalb keine gemeinsame Wortgruppe. Ein Apostroph innerhalb eines Wortes kann erhalten bleiben.

Standardmäßig werden Groß- und Kleinschreibung zusammengefasst. Das lässt sich umstellen. Unterschiedliche Wortendungen werden getrennt gezählt. Für Lesezeit und Gesamtwortzahl nutze die [Textstatistik](/de/tools/text-statistics/). Einzelne Wörter kannst du mit dem [Wortwolken-Generator](/de/tools/word-cloud-generator/) visualisieren.
