## Die Spezifität von CSS-Selektoren berechnen und vergleichen

Fügen Sie einen Selektor oder eine kommagetrennte Liste ein, um die Gewichtungen direkt zu vergleichen. Probieren Sie `#app .link, nav a:hover` aus. Bei mehreren Selektoren wird die höchste Gewichtung markiert. Haben mehrere Selektoren denselben Höchstwert, werden sie alle markiert.

## Die drei Werte der Spezifität lesen

Der erste Wert zählt ID-Selektoren, der zweite Klassenselektoren, Attributselektoren und Pseudoklassen, der dritte Typselektoren und Pseudoelemente. Vergleichen Sie die Werte von links nach rechts. Beispielsweise hat `(1, 0, 0)` Vorrang vor `(0, 10, 0)`, weil sich bereits der erste Wert unterscheidet. Der Universalselektor `*` und Kombinatoren tragen null bei.

## Funktionale Pseudoklassen berücksichtigen

`:where()` und sein gesamter Inhalt tragen null bei. `:is()`, `:not()` und `:has()` übernehmen die Spezifität des spezifischsten Selektors in ihrer Argumentliste. Bei `:nth-child()` und `:nth-last-child()` zählt die Pseudoklasse selbst. Ist eine `of`-Liste vorhanden, kommt die höchste Spezifität daraus hinzu. Ersetzen Sie bei einem verschachtelten Selektor wie `& .link` das `&` durch die übergeordnete Selektorliste in `:is()`. Verwenden Sie zum Beispiel `:is(#app, .panel) .link` für eine Regel unter `#app, .panel`.

## Spezifität in der CSS-Kaskade einordnen

Die Spezifität vergleicht Selektoren für Deklarationen mit gleichem Ursprung, gleicher Wichtigkeit und gleicher Kaskadenebene, die dasselbe Element treffen. Bei Gleichstand können die Nähe zur Wurzel des Geltungsbereichs und die Reihenfolge im Quellcode entscheiden. Die Entwicklerwerkzeuge Ihres Browsers zeigen die gesamte Kaskade für ein Element einschließlich Inline-Stilen.
