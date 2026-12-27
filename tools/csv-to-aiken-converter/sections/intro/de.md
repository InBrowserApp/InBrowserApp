## Tabellenfragen in Moodle importieren

Das [Aiken-Format](https://docs.moodle.org/en/Aiken_format) eignet sich für Multiple-Choice-Fragen mit einer richtigen Antwort. Füge Zellen aus Excel oder Google Sheets einschließlich Kopfzeile ein oder öffne eine UTF-8-CSV- oder TSV-Datei. Fragen und Lösungsschlüssel bleiben in diesem Browser.

1. Verwende die exakte Kopfzeile `Question,A,B,C,Answer`. Die erste und letzte Bezeichnung bleiben Englisch. Verwende 2 bis 26 aufeinanderfolgende Antwortspalten ab `A`.
2. Schreibe eine Frage pro Zeile und den richtigen Buchstaben in `Answer`. Lasse ungenutzte Antworten rechts vor dem Lösungsschlüssel leer.
3. Prüfe die Vorschau und lade die TXT-Datei herunter. Wähle in der Moodle-Fragensammlung **Import** und **Aiken-Format**, lade die Datei hoch und prüfe die Antworten vor dem Quiz.

## So wird eine Zeile zur Frage

Bei der obigen Kopfzeile lässt `Was ist 6 × 7?,42,36,,A` die Spalte C leer. Moodle ordnet den Lösungsbuchstaben der Reihenfolge in der Datei zu, auch wenn die Antworten später gemischt werden.

```text
Was ist 6 × 7?
A) 42
B) 36
ANSWER: A
```

## Häufige Importfehler beheben

- Trenne Spalten mit Kommas, Tabulatoren oder Semikolons. Setze in CSV-Dateien eine Frage mit Komma in doppelte Anführungszeichen. Prüfe verschobene Spalten im [CSV-Editor](/de/tools/csv-editor/).
- Fragen und Antworten müssen jeweils in einer Zeile stehen. Moodle erkennt Zeilen mit `A)` oder `B.` am Anfang als Antwort und `ANSWER:` als Lösungsschlüssel. Formuliere solche Fragen um.
- Datensatznummern zählen die Kopfzeile als 1 und überspringen Leerzeilen. Korrigiere den angegebenen Datensatz, um den Export zu ermöglichen. Verwende GIFT oder Moodle XML für mehrere richtige Antworten oder Feedback.

Für zweispaltige Lernnotizen eignet sich der [Karteikarten-Generator](/de/tools/flashcard-maker/) zum Üben im Browser.
