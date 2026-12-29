## Jak szybko drga masa na sprężynie?

Wpisz poruszającą się masę i stałą sprężystości. Częstotliwość własna oznacza liczbę pełnych drgań na sekundę po wychyleniu i zwolnieniu masy. Okres to czas jednego pełnego drgania od skrajnego położenia z powrotem do tego samego położenia.

Dla masy 2 kg i stałej 200 N/m częstość kołowa wynosi 10 rad/s. Podziel przez `2π`, aby otrzymać około 1,592 Hz, czyli jedno drganie co 0,628 sekundy. Sprężyna 0,2 N/mm daje ten sam wynik.

Aby sprawdzić wynik [stoperem](../stopwatch/), zmierz czas dziesięciu pełnych drgań od pierwszego do jedenastego maksimum i podziel go przez dziesięć.

## Dobór sprężyny do zadanej częstotliwości

Wybierz stałą sprężystości jako obliczaną wielkość. Wpisz masę i wybierz częstotliwość lub okres jako drugą daną. Dla 2 kg i okresu 1 sekundy potrzebna sztywność to około 78,96 N/m.

- Częstość kołowa: `ω = √(k/m)`
- Częstotliwość własna: `f = ω/(2π)`
- Okres: `T = 1/f`

Tutaj `k` to stała sprężystości w N/m, a `m` to masa w kg. Dla tej samej sprężyny czterokrotne zwiększenie masy podwaja okres. Jeśli zmierzono siłę i wychylenie, użyj [kalkulatora prawa Hooke’a](../hookes-law-calculator/), aby wyznaczyć sztywność.

## Kiedy model ma zastosowanie?

Obliczenie zakłada jedną poruszającą się masę, liniową sprężynę o pomijalnej masie i brak tłumienia. W układzie pionowym grawitacja przesuwa położenie równowagi bez zmiany częstotliwości własnej. Ciężka sprężyna, tarcie i duże wychylenia poza zakresem liniowym mogą zmienić zmierzony okres. Dla ciężarka na nici użyj [kalkulatora wahadła matematycznego](../simple-pendulum-calculator/).
