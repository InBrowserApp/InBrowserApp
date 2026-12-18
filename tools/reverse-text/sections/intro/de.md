## Text umkehren

Füge Text ein und wähle, was umgekehrt werden soll. Das Ergebnis wird während der Eingabe aktualisiert. Mit **Ergebnis kopieren** kannst du es in ein Dokument oder eine Tabelle einfügen. Der Text bleibt in deinem Browser.

- **Gesamter Text** — Liest vom letzten bis zum ersten Zeichen einschließlich Zeilenumbrüchen. Beispiel: `Hello!` wird zu `!olleH`.

- **Zeichen in jeder Zeile** — Schreibt jede Zeile rückwärts, ohne sie zu verschieben. Nützlich für eine Spalte kurzer Zeichenfolgen.

- **Wortfolge in jeder Zeile** — Macht aus `one two three` die Folge `three two one`. Wörter sind Gruppen von Zeichen ohne Leerraum. Satzzeichen bleiben beim Wort; Abstände einschließlich Tabulatoren und mehrfacher Leerzeichen behalten ihre Reihenfolge.

- **Zeilenfolge** — Setzt die letzte Zeile an den Anfang, etwa um in einem Protokoll den ältesten Eintrag zuerst zu lesen. Leere und doppelte Zeilen bleiben erhalten. Ein abschließender Zeilenumbruch bleibt in diesem Modus am Ende.

## Was geschieht mit Emoji und Text von rechts nach links?

Die Zeichenumkehr nutzt die Unicode-Graphemgrenzen des Browsers. Ein Buchstabe mit kombinierendem Akzent oder ein Emoji mit Hautton wird normalerweise als Einheit verschoben. Die Textfelder vereinheitlichen Zeilenenden zu LF.

Die Umkehr ändert die gespeicherte Zeichenfolge. Der Browser wendet weiterhin die normalen Leserichtungen auf gemischten arabischen, hebräischen, lateinischen und numerischen Text an.

[Textzeilen sortieren](/de/tools/text-line-sorter/) · [Liste zufällig sortieren](/de/tools/list-randomizer/).
