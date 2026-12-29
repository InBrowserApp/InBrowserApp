## Od czego zależy częstotliwość własna sprężyny?

Odchyl masę nieco od położenia równowagi i puść ją. Sprężyna przyciąga ją z powrotem, ale bezwładność przenosi ją poza położenie równowagi. Częstotliwość własna **f**, wyrażana w hercach, oznacza liczbę pełnych drgań na sekundę. Okres **T** to czas jednego pełnego drgania, na przykład od najwyższego położenia do najniższego i z powrotem.

Dla masy **m** w kilogramach i sztywności sprężyny **k** w N/m częstość kołowa wynosi `ω = √(k/m)` w rad/s. Dalej `f = ω/(2π)` oraz `T = 1/f`. Czterokrotne zwiększenie sztywności podwaja częstotliwość przy tej samej masie. Czterokrotne zwiększenie masy podwaja okres.

## Przykład dla obciążenia 2 kg

Sprężyna o sztywności 200 N/m (0,2 N/mm) daje `ω = √(200/2) = 10 rad/s`, czyli około **1,59155 Hz** lub **0,628319 s na drganie**. Aby sprawdzić wynik [stoperem](../stopwatch/), zmierz czas dziesięciu pełnych drgań od pierwszego do jedenastego maksimum i podziel go przez dziesięć.

Aby dobrać sprężynę do zadanej częstotliwości, wybierz sztywność i wpisz masę oraz częstotliwość. Dla 2 kg i 2 Hz wzór `k = m(2πf)²` daje około **316 N/m**. Jeśli znasz okres, użyj `ω = 2π/T`, a dla nieznanej masy — `m = k/ω²`.

## Kiedy model ma zastosowanie?

Model dotyczy jednej poruszającej się masy i liniowej sprężyny o pomijalnej masie i tłumieniu. Grawitacja przesuwa położenie równowagi pionowej sprężyny, lecz nie zmienia tej idealnej częstotliwości. Ciężka sprężyna, tarcie lub kilka ruchomych części mogą zmienić mierzony ruch. Samo to oszacowanie nie wystarcza do określenia bezpiecznego obciążenia.

Jeśli znasz siłę i wydłużenie, wyznacz sztywność za pomocą [kalkulatora prawa Hooke’a](../hookes-law-calculator/). Dla ciężarka wahającego się na nici użyj [kalkulatora wahadła matematycznego](../simple-pendulum-calculator/).
