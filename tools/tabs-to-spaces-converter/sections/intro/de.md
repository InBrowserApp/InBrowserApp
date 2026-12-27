## Tabs in Leerzeichen umwandeln

Füge Code ein und übernimm die Tabulatorbreite deines Editors. **Nur Einrückung** erfasst pro Zeile nur Leerzeichen und Tabs vor dem ersten anderen Zeichen. Tabs in Kommentaren, Text und Datenfeldern bleiben erhalten. Schalte die Option aus, um auch Tabs zwischen Berichtsspalten zu ersetzen.

In einer Festbreitenschrift sehen beide Texte oft gleich aus. Unter dem Ergebnis steht die Zahl der geänderten Tabs. Kopiere den Text oder lade ihn als UTF-8-Datei herunter. Der Browser vereinheitlicht Zeilenenden auf LF.

## Warum ein Tab weniger als vier Leerzeichen ergeben kann

Bei Breite 4 und Zählung ab null liegen Tabstopps in den Spalten 4, 8, 12 usw. Ein Tab springt zum nächsten Stopp. `→` steht für einen Tab, `·` für ein Leerzeichen.

- Aus `→item` wird `····item`.
- Aus `··→item` wird ebenfalls `····item`, da zwei Spalten schon belegt sind.
- Ohne Beschränkung auf Einrückungen wird aus `name→42` der Text `name····42`. Der Tab springt von Spalte 4 auf 8.

## Leerzeichen zurück in Tabs umwandeln

**Leerzeichen in Tabs** verkürzt Folgen normaler Leerzeichen. Bei Breite 4 werden sechs führende Leerzeichen zu einem Tab und zwei Leerzeichen. Einzelne Wortabstände bleiben bestehen. Erneutes Auflösen stellt die Spaltenpositionen wieder her, die Mischung aus Tabs und Leerzeichen kann abweichen.

Jeder Unicode-Codepunkt zählt als eine Spalte. Terminals zeigen breite Zeichen, Emojis und kombinierende Zeichen teils anders an. Die Eingabe gilt als Klartext. Prüfe vor dem Speichern Zeichenkettenliterale, tabulatorgetrennte Dateien und Makefile-Rezepte, da Tabs dort Bedeutung haben können.

Finde [unsichtbare Zeichen](../unicode-invisible-character-checker/) oder [entferne überflüssige Leerzeichen](../remove-extra-spaces/) im Fließtext.
