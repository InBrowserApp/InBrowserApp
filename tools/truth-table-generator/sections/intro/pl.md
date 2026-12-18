## Utwórz tabelę prawdy z formuły

Wpisz jedno wyrażenie z pojedynczych liter od A do Z. Wielkie i małe litery oznaczają tę samą zmienną. Generator wyświetla wszystkie kombinacje w kolumnach alfabetycznych: `0` oznacza fałsz, a `1` prawdę. Dla n różnych zmiennych są 2ⁿ wiersze; trzy zmienne dają osiem.

`P → Q` jest fałszywe tylko, gdy P jest prawdziwe, a Q fałszywe. Wczytaj przykład `(P → Q) ↔ (¬P ∨ Q)`. Obie strony są zgodne w każdym wierszu, więc wynik jest zawsze prawdziwy. Pokaż kolumny pośrednie, aby je porównać. Skopiuj widoczne kolumny jako tekst rozdzielony tabulatorami do arkusza.

## Operatory logiczne i kolejność obliczeń

Użyj przycisków lub poniższych zapisów w kolejności od najwyższego do najniższego priorytetu:

- **NIE** — `¬`, `!`, `~` lub `NOT` odwraca wartość logiczną.
- **I** — `∧`, `&`, `&&` lub `AND` wymaga dwóch prawdziwych wartości.
- **Alternatywa wykluczająca** — `⊕`, `^` lub `XOR` jest prawdziwa, gdy wartości się różnią.
- **LUB** — `∨`, `|`, `||` lub `OR` wymaga co najmniej jednej prawdziwej wartości.
- **Implikacja** — `→`, `->` lub `=>` jest fałszywa tylko przy prawdziwym poprzedniku i fałszywym następniku.
- **Równoważność** — `↔`, `<->`, `<=>` lub `IFF` jest prawdziwa, gdy wartości są zgodne.

Nawiasy zmieniają kolejność. Implikacja grupuje od prawej: `P → Q → R` oznacza `P → (Q → R)`. Oddzielaj operatory słowne od liter spacjami. Pisz `A AND B` zamiast `AB`.

## Jak odczytać wynik

**Tautologia** jak `P ∨ ¬P` jest zawsze prawdziwa. **Sprzeczność** jak `P ∧ ¬P` jest zawsze fałszywa. **Formuła przygodna** jak `P ⊕ Q` ma wiersze prawdziwe i fałszywe.

Aby uprościć wyrażenie na podstawie znanych wyników, użyj [narzędzia do map Karnaugha](/pl/tools/karnaugh-map-solver/). Układ z bramkami i przełącznikami sprawdzisz w [symulatorze układów logicznych](/pl/tools/logic-circuit-simulator/).
