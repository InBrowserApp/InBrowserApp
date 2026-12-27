## Jak czytać macierz pomyłek?

Klasą dodatnią jest ta, którą chcesz wykryć, np. spam. Zwykłe wiadomości są ujemne. Wiersze pokazują klasy rzeczywiste, kolumny przewidywane. Wpisz **liczby przypadków** dla jednego progu, a dla brakujących wyników 0.

Na 200 wiadomości filtr poprawnie przepuścił 90 zwykłych (TN) i wykrył 80 spamów (TP). Błędnie oznaczył 10 zwykłych (FP) i przeoczył 20 spamów (FN).

Jeśli prognozy są w wierszach, transponuj tabelę. Gdy klasa ujemna jest pierwsza, u góry jest `TN, FP`, a na dole `FN, TP`. Sprawdź kolejność klas przed skopiowaniem z scikit-learn.

## Precyzja, czułość i miara F1

- **Precyzja** mówi, ile oznaczonych wiadomości było spamem. `TP / (TP + FP)` daje 80 z 90, czyli **88,89%**.
- **Czułość** (recall) mówi, ile spamu wykryto. `TP / (TP + FN)` daje 80 ze 100, czyli **80%**.
- **F1** to średnia harmoniczna precyzji i czułości, gdy obie są dodatnie. Wzór `2 × TP / (2 × TP + FP + FN)` daje **84,21%**.

Gdy blokowanie ważnej poczty jest kosztowne, liczy się precyzja. Gdy bardziej szkodzi przeoczony spam, liczy się czułość. Każdy próg wymaga oddzielnej macierzy.

## Kiedy dokładność myli?

Dokładność to odsetek trafnych klasyfikacji `(TP + TN) / total`. Gdy spam stanowi 1%, przepuszczenie całej poczty daje 99% dokładności mimo niewykrycia spamu.

Swoistość to `TN / (TN + FP)`, a odsetek wyników fałszywie dodatnich to `FP / (TN + FP)`. Zrównoważona dokładność uśrednia swoistość i czułość, nadając klasom równe wagi. Zbadaj wpływ częstości bazowej na precyzję w [kalkulatorze twierdzenia Bayesa](../bayes-theorem-calculator/).

Kreska oznacza zerowy mianownik. Bez dodatnich prognoz precyzja jest nieokreślona. Jeśli są rzeczywiste przypadki dodatnie, czułość i F1 wynoszą wtedy zero. Zrównoważona dokładność wymaga przynajmniej jednego przypadku z każdej klasy rzeczywistej.
