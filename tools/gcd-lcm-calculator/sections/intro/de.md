## So berechnest du ggT und kgV mehrerer Zahlen

Gib mindestens zwei ganze Zahlen ein oder füge eine Spalte aus einer Tabelle ein. Leerzeichen, Kommas und Zeilenumbrüche trennen die Zahlen voneinander. Schreibe deshalb für eintausendzweihundert einfach `1200`. Beide Ergebnisse werden beim Tippen aktualisiert. Klappe **Rechenweg** auf, um zu sehen, wie jede weitere Zahl in die Berechnung eingeht.

Mit **Beispiel laden** setzt du `12, 18, 24` ein. Der größte gemeinsame Teiler (ggT) ist **6**, das kleinste gemeinsame Vielfache (kgV) ist **72**. Englische Aufgaben verwenden für den ggT die Kürzel GCD, GCF oder HCF und für das kgV das Kürzel LCM.

## Wann brauche ich den ggT und wann das kgV?

**Gleichmäßig aufteilen.** Du möchtest 12 Bleistifte, 18 Aufkleber und 24 Karten auf möglichst viele Tüten verteilen. Wenn alle Tüten denselben Inhalt haben sollen und nichts übrig bleiben darf, kannst du 6 Tüten füllen. In jede kommen 2 Bleistifte, 3 Aufkleber und 4 Karten. Der ggT ist die größte Zahl, durch die sich 12, 18 und 24 ohne Rest teilen lassen.

**Die nächste gemeinsame Abfahrt finden.** Drei Busse fahren gleichzeitig ab. Der erste fährt alle 12 Minuten, der zweite alle 18 und der dritte alle 24 Minuten. Nach 72 Minuten fahren erstmals wieder alle drei gleichzeitig ab. Bei positiven ganzen Zahlen ist das kgV die kleinste positive Zahl, die ein Vielfaches jeder dieser Zahlen ist. Es liefert auch den Hauptnenner für Brüche wie `1/12`, `1/18` und `1/24`. Mit dem [Bruchrechner](/de/tools/fraction-calculator/) kannst du jeweils zwei Brüche addieren oder das Ergebnis kürzen.

## So funktioniert die Berechnung

Der euklidische Algorithmus bestimmt den ggT durch wiederholtes Teilen mit Rest. Für 18 und 12 ergeben sich `18 = 1 × 12 + 6` und `12 = 2 × 6 + 0`. Der letzte Rest ungleich null ist 6. Für das kgV teilst du eine der beiden Zahlen durch 6 und multiplizierst das Ergebnis mit der anderen Zahl. Das ergibt `12 ÷ 6 × 18 = 36`.

Mit der nächsten Zahl rechnest du für beide Ergebnisse getrennt weiter. Der ggT von 6 und 24 ist weiterhin 6. Für das kgV von **36** und **24** brauchst du den ggT dieser beiden Zahlen. Er beträgt 12. Damit erhältst du `36 ÷ 12 × 24 = 72`.

## Was passiert bei negativen Zahlen und null?

Der Rechner verwendet die Beträge der Zahlen. Für `-12, 18` erhältst du daher 6 und 36. Sobald eine Zahl null ist, ist auch das kgV null. Der ggT von 0 und 18 ist 18. Für eine Liste aus lauter Nullen gibt dieser Rechner per Konvention für beide Ergebnisse 0 aus. Er rechnet mit ganzen Zahlen, sodass auch bei großen Ergebnissen alle Stellen exakt bleiben, selbst beim Kopieren.
