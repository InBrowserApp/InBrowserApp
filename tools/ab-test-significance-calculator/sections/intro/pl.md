## Porównanie dwóch współczynników konwersji

Użyj jednego wiersza danych na grupę. W teście rejestracji wpisz liczbę unikalnych odwiedzających przypisanych do każdej wersji oraz liczbę osób, które się zarejestrowały. W obu grupach stosuj ten sam okres obserwacji i definicję konwersji. Osoba, która zarejestrowała się dwa razy, liczy się raz.

W przykładzie konwersji dokonuje 100 z 1000 odwiedzających w A i 120 z 1000 w B. Współczynniki wynoszą 10% i 12%.

- **Różnica bezwzględna** to B minus A: wzrost o 2 punkty procentowe.
- **Zmiana względna** dzieli różnicę przez A: wzrost o 20%. Gdy A wynosi zero, iloraz jest nieokreślony, ale różnica punktowa nadal działa.

## Czy różnica jest istotna statystycznie?

Dwustronny test z sprawdza, czy współczynniki różnią się w dowolnym kierunku. Przy hipotezie równych prawdopodobieństw konwersji zsumuj osoby z konwersją z obu grup i podziel przez wszystkich odwiedzających, aby otrzymać r. Dla liczebności nA i nB błąd standardowy to `√(r × (1 − r) × (1/nA + 1/nB))`. Podziel różnicę proporcji przez ten błąd, aby otrzymać z.

Wartość p to prawdopodobieństwo, przy tej hipotezie, otrzymania statystyki co najmniej tak skrajnej w dowolnym kierunku. W przykładzie wynosi około 0,153, powyżej progu 0,05. Dane nie wykazują różnicy, ale nie dowodzą też równego działania wersji. Istotna statystycznie zmiana może być zbyt mała, by uzasadnić wdrożenie.

## Kiedy stosować test?

Użyj niezależnych, losowo przydzielonych grup i jednego porównania zaplanowanego z góry. Wielokrotne sprawdzanie i zatrzymanie, gdy p spadnie poniżej 0,05, zwiększa liczbę wyników fałszywie dodatnich. Wiele wariantów lub metryk również wymaga korekt.

Kalkulator nie wykonuje testu z, jeśli w którejkolwiek grupie występuje mniej niż 10 konwersji lub 10 przypadków bez konwersji, zaobserwowanych albo oczekiwanych przy równych współczynnikach konwersji. Pomnóż liczebność każdej grupy przez łączny współczynnik r oraz przez 1 − r, aby otrzymać oczekiwane liczby. Przy małych liczebnościach rozważ dokładny test Fishera. Więcej o prawdopodobieństwach ogonowych znajdziesz w [kalkulatorze rozkładów prawdopodobieństwa](/pl/tools/probability-distribution-calculator/).
