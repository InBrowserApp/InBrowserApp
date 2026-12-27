## Zamień kolumnę tekstu w wyrażenie regularne

Wklej wartości z arkusza, listy słów kluczowych lub raportu, po jednej w wierszu. Generator traktuje każdy wpis jako tekst dosłowny. Pomija puste wiersze, usuwa identyczne duplikaty i zachowuje różnice w wielkości liter. Wyłącz usuwanie spacji, jeśli spacje na początku lub końcu mają znaczenie. Lista pozostaje w przeglądarce.

Użyj narzędzia, aby filtrować raport według kilku stron docelowych, znaleźć dowolny identyfikator z zestawu produktów lub pogrupować warianty pisowni marki. Jeśli wartości są w jednym wierszu rozdzielonym przecinkami, najpierw użyj [konwertera list](../comma-separated-list-converter/), aby umieścić każdy wpis w osobnym wierszu.

## Jak działa wzorzec

Wypróbuj przykład z `v1.2`, `C++` i `A|B`. Dopasowanie całych wartości daje `^(?:v1\.2|C\+\+|A\|B)$`. Niepoprzedzone znakiem ucieczki pionowe kreski oddzielają alternatywy. Odwrotne ukośniki sprawiają, że kropka, plusy i pionowa kreska w `A|B` są traktowane dosłownie. Grupa nieprzechwytująca wiąże obie kotwice ze wszystkimi alternatywami.

- **Cała wartość** używa zarówno `^`, jak i `$`. Dopasowuje `v1.2`, a odrzuca `v1x2` i `v1.20`.
- **Zawiera** pomija obie kotwice, dzięki czemu wyszukiwanie może znaleźć `C++` w `Learn C++ today`.
- **Zaczyna się od** zachowuje tylko `^`. Użyj do prefiksów ścieżek, takich jak `/shop/`.
- **Kończy się na** zachowuje tylko `$`. Użyj do rozszerzeń, takich jak `.pdf`.

Dłuższe wpisy są pierwsze, dzięki czemu wyszukiwanie `cat` i `catalog` może dopasować całe `catalog`. Długość wzorca jest liczona w jednostkach kodowych UTF-16, łącznie ze znakami ucieczki i kotwicami.

## Gdzie wkleić wynik

Skopiuj wzorzec do pola wyrażenia regularnego lub do [testera wyrażeń regularnych](../regex-tester-replacer/). Wynik nie zawiera otaczających ukośników ani flag. Aby wyszukać fragment tekstu, wybierz operację wyszukiwania w narzędziu docelowym. Narzędzie, które zawsze dopasowuje całe pole, nadal wymaga pełnego dopasowania. Rozróżnianie wielkości liter i zachowanie w trybie wielowierszowym zależą od narzędzia docelowego.

Jeśli umieszczasz wzorzec w ciągu ujętym w cudzysłów w kodzie źródłowym, stosuj zasady znaków ucieczki danego języka. Na przykład dosłowna kropka to `\.` w polu wyrażenia regularnego i `"\\."` w ciągu JSON. Niektóre usługi ograniczają długość wzorca, więc jeśli długa lista zostanie odrzucona, spróbuj mniejszej partii.
