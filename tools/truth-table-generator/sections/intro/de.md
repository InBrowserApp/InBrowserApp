## Wahrheitstabelle aus einer Formel erstellen

Gib einen Ausdruck mit einzelnen Buchstaben von A bis Z ein. Groß- und Kleinbuchstaben bezeichnen dieselbe Variable. Der Generator listet alle Kombinationen mit alphabetischen Spalten, `0` für falsch und `1` für wahr. Bei n verschiedenen Variablen gibt es 2ⁿ Zeilen; drei Variablen ergeben acht.

`P → Q` ist nur falsch, wenn P wahr und Q falsch ist. Lade das Beispiel `(P → Q) ↔ (¬P ∨ Q)`. Beide Seiten stimmen in jeder Zeile überein, das Ergebnis ist immer wahr. Zeige Zwischenspalten zum Vergleichen. Kopiere sichtbare Spalten als tabulatorgetrennten Text in eine Tabellenkalkulation.

## Logische Operatoren und Auswertungsreihenfolge

Verwende die Symboltasten oder die folgenden Eingaben, von höchster zu niedrigster Priorität:

- **NICHT** — `¬`, `!`, `~` oder `NOT` kehrt den Wahrheitswert um.
- **UND** — `∧`, `&`, `&&` oder `AND` verlangt zwei wahre Eingaben.
- **Exklusives ODER** — `⊕`, `^` oder `XOR` ist wahr, wenn die Eingaben verschieden sind.
- **ODER** — `∨`, `|`, `||` oder `OR` verlangt mindestens eine wahre Eingabe.
- **Implikation** — `→`, `->` oder `=>` ist nur bei wahrer Voraussetzung und falscher Folgerung falsch.
- **Äquivalenz** — `↔`, `<->`, `<=>` oder `IFF` ist wahr, wenn beide Werte übereinstimmen.

Klammern ändern die Reihenfolge. Implikationen werden von rechts gruppiert: `P → Q → R` bedeutet `P → (Q → R)`. Trenne Wortoperatoren durch Leerzeichen von Buchstaben. Schreibe `A AND B` statt `AB`.

## Ergebnis lesen

Eine **Tautologie** wie `P ∨ ¬P` ist immer wahr. Eine **Kontradiktion** wie `P ∧ ¬P` ist immer falsch. Eine **Kontingenz** wie `P ⊕ Q` hat wahre und falsche Zeilen.

Für einen einfacheren Ausdruck aus vorhandenen Ausgabewerten nutze den [Karnaugh-Diagramm-Löser](/de/tools/karnaugh-map-solver/). Zum Testen einer Schaltung mit Gattern und Schaltern nutze den [Logikschaltungssimulator](/de/tools/logic-circuit-simulator/).
