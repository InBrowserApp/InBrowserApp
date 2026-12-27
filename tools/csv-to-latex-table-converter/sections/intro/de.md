## Aus CSV oder Excel-Zellen eine LaTeX-Tabelle erstellen

Füge CSV oder Zellen aus Excel oder Google Sheets ein oder öffne eine CSV- oder TSV-Datei in UTF-8. Komma, Tabulator, Semikolon und senkrechter Strich werden automatisch erkannt. Stimmt die Spaltenzahl nicht, wähle das Trennzeichen selbst. Bei einer Arbeitsmappe zuerst [ein Blatt als CSV exportieren](../spreadsheet-data-export/).

Die Ausrichtung gilt für alle Spalten. Mit Spaltenüberschriften wird die erste Zeile fett und erhält unten eine Linie. Füge das Ergebnis in den Dokumenttext ein oder speichere es als `table.tex` und binde es mit `\input{table.tex}` ein. Die Datei enthält nur den `tabular`‑Abschnitt. Für Beschriftung oder Nummerierung setze ihn in eine `table`‑Umgebung.

## Was passiert mit Sonderzeichen?

Aus der CSV-Datenzeile `"Research & development",25%` wird `Research \& development & 25\% \\`. Das erste & erscheint als Zeichen, das zweite trennt die Spalten. Umgebende Anführungszeichen entfallen beim Einlesen. Führende Nullen wie bei `0012` bleiben erhalten.

Dollarzeichen, Unterstriche und Rückstriche gelten als Text. Zeilenumbrüche in Anführungszeichen werden zu Leerzeichen. Ergänze Formeln nach der Umwandlung. Für mehrere Sprachen eignen sich etwa XeLaTeX und Schriften mit den benötigten Zeichen.

## Standardlinien oder booktabs?

Standardmäßig genügt `\hline` ohne Zusatzpaket. Für mehr Abstand und unterschiedliche Linienstärken wie in Fachartikeln aktiviere **booktabs** und setze `\usepackage{booktabs}` vor `\begin{document}`. Der Code verwendet oben `\toprule`, unter den Überschriften `\midrule` und unten `\bottomrule`.

Lange Zellinhalte und Tabellen über mehrere Seiten werden nicht automatisch umbrochen. Entferne unnötige Spalten im [CSV-Editor](../csv-editor/) und prüfe die Tabelle im Dokument oder in der [LaTeX-Vorschau](../latex-previewer/).
