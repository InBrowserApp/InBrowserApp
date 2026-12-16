## Sudoku prüfen, ohne die Lösung zu sehen

Wähle ein Feld und gib die Ziffer über den Ziffernblock auf dem Bildschirm oder deine Tastatur ein. Mit den Pfeiltasten wechselst du das Feld, mit der Rücktaste oder Entf löschst du eine Ziffer. **Sudoku prüfen** zeigt dir, ob es genau eine Lösung gibt. Deine Eingaben bleiben unverändert.

Für einen einzelnen Hinweis wählst du ein leeres Feld und dann **Ein Feld aufdecken**. Ist das Feld schon belegt, wird das nächste freie Feld aufgedeckt. **Sudoku lösen** zeigt die vollständige Lösung. In beiden Fällen kannst du zum ursprünglichen Rätsel zurückkehren.

## Sudoku als Text einfügen

Verwende eine Zeile mit 81 Zeichen oder neun Zeilen mit je neun Zeichen. Beginne oben links und lies jede Zeile von links nach rechts. Für leere Felder steht `0` oder `.`. Leerzeichen und Zeilenumbrüche werden ignoriert. So ergeben `53..7....` und `530070000` dieselbe erste Zeile.

Beim Laden ersetzt der Text das aktuelle Rätsel. Die fertige Lösung kannst du als neun Zeilen mit Ziffern kopieren.

## Was bedeuten die Ergebnisse?

In einem klassischen Sudoku kommt jede Ziffer von 1 bis 9 in jeder Zeile, jeder Spalte und jedem 3×3-Block genau einmal vor. Doppelte Ziffern widersprechen dieser Regel direkt. Ein Rätsel kann aber auch ohne sichtbare Wiederholungen unlösbar sein. Vergleiche dann die Vorgaben mit der Vorlage.

Bei einer eindeutigen Lösung ist für jedes leere Feld nur ein Wert mit allen Regeln vereinbar, wenn das Gitter vollständig ausgefüllt ist. Sind mehrere Lösungen möglich, bleibt das Gitter unverändert. Prüfe, ob du beim Übertragen eine Ziffer vergessen hast.

Die Suche probiert mögliche Belegungen aus und endet, sobald sie eine zweite Lösung findet. Damit schwierige Eingaben die Seite nicht blockieren, ist die Suche begrenzt. Wird die Grenze erreicht, bleibt das Ergebnis offen. Der Löser arbeitet im Browser nach den klassischen Regeln. Zusätzliche Bedingungen wie Diagonalen oder Summenbereiche beim Killer-Sudoku berücksichtigt er nicht.
