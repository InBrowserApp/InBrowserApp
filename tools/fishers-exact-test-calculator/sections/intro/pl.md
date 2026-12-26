## Kiedy używać dokładnego testu Fishera

Test służy do porównania dwóch niezależnych grup, gdy każda obserwacja ma jeden z dwóch wyników. Działa przy małych liczebnościach, także z zerami w komórkach, gdy [przybliżenie chi-kwadrat](../chi-square-test-calculator/) może być zawodne. Każdą obserwację policz raz. Odpowiedzi tych samych osób przed zmianą i po niej wymagają metody dla danych sparowanych, np. testu McNemary.

## Jak wprowadzić tabelę kontyngencji 2×2

Załóżmy, że subskrypcję odnowił 1 z 10 klientów w grupie A oraz 11 z 14 w grupie B. Wpisz odnowienia pod **Tak**, a brak odnowienia pod **Nie**. Wklej oba wiersze do dowolnej komórki lub wczytaj przykład.

```text
1   9
11  3
```

Iloraz szans z próby wynosi `(1 × 3) / (9 × 11)`, czyli około **0,0303**. Porównuje szanse, a nie odsetki osób, które odnowiły subskrypcję. Zerowy licznik daje 0, a zerowy mianownik ∞. Nie dodaje się korekty. Program podający warunkowy estymator ilorazu szans może zwrócić inną wartość.

## Jak interpretować wartości p

Przy ustalonych sumach wierszy i kolumn liczba odnowień w A ma rozkład hipergeometryczny przy założeniu niezależności. Dwustronna wartość p to suma prawdopodobieństw wszystkich tabel o prawdopodobieństwie nie większym niż prawdopodobieństwo tabeli zaobserwowanej. Tutaj **p ≈ 0,00275946**. To dowód na związek, ale nie wskazuje przyczyny różnicy.

Testu jednostronnego użyj tylko wtedy, gdy kierunek wybrano przed poznaniem danych. Dla mniejszych szans w A uwzględnij tabele z najwyżej jednym odnowieniem w A, a dla większych — z co najmniej jednym. Oba ogony obejmują tabelę zaobserwowaną. W większych eksperymentach mierzących wzrost konwersji wypróbuj [kalkulator testu A/B](../ab-test-significance-calculator/).
