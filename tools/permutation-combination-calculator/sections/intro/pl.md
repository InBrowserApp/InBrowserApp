## Kiedy kolejność ma znaczenie?

Wpisz liczbę różnych elementów **n** i liczbę wybieranych elementów **r**. Obie liczby aktualizują się podczas pisania. Zastanów się, czy zamiana dwóch wybranych elementów zmienia wynik.

- **Kombinacje (nCr).** Wybierz 3 z 10 osób do zespołu. Te same trzy osoby tworzą jeden zespół niezależnie od kolejności. Możliwych jest **120** zespołów.
- **Wariacje (nPr).** Przyznaj złoto, srebro i brąz 3 z tych samych 10 osób. Zamiana złota ze srebrem zmienia wynik. Możliwych jest **720** obsad podium.

Bez powtórzeń pierwsze miejsce ma 10 możliwości, drugie 9, a trzecie 8. Daje to `10 × 9 × 8 = 720`. Każdy zespół występuje w `3! = 6` kolejnościach, więc dzielenie przez 6 daje 120. Ogólnie `nPr = n! / (n − r)!` i `nCr = nPr / r!`. Wykrzyknik oznacza silnię, przy czym `0! = 1`.

## Co jeśli element można wybrać więcej niż raz?

Włącz **Dopuść powtórzenia**, aby ponownie używać elementów. Trzycyfrowy kod z cyfr od 0 do 9 ma `10³ = 1000` możliwości, w tym 000. Dla wyborów uporządkowanych wzór to `n^r`. Dla nieuporządkowanych, np. trzech gałek z dziesięciu smaków lodów, użyj `C(n + r − 1, r)`. Daje to `C(12, 3) = 220` kombinacji smaków.

Wybór zerowej liczby elementów daje jedną możliwość: pusty wybór. Wszystkie wyniki są dokładnymi liczbami całkowitymi. Skopiuj liczbę, aby zachować wszystkie cyfry. Aby obliczyć prawdopodobieństwo określonej liczby sukcesów w niezależnych próbach, użyj opcji rozkładu dwumianowego w [kalkulatorze rozkładów prawdopodobieństwa](/pl/tools/probability-distribution-calculator/).
