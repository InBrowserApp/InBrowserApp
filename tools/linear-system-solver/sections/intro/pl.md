## Jak wprowadzić układ równań liniowych?

Wybierz 2 × 2 dla dwóch równań z niewiadomymi x i y lub 3 × 3 dla trzech równań z niewiadomymi x, y i z. Przenieś wyrazy z niewiadomymi na lewą stronę, a wyrazy wolne na prawą. W każdym wierszu wpisz współczynniki w tej samej kolejności. Dla `x − 2y = 5` wpisz `1`, `-2` i `5`. Jeśli w równaniu brakuje niewiadomej, wpisz przy niej 0. Używaj ułamków zwykłych, takich jak `1/3`, aby uniknąć zaokrągleń.

W kasie sprzedano siedem biletów za łącznie 18 zł. Bilet dla dziecka kosztuje 2 zł, a dla osoby dorosłej 3 zł. Jeśli x oznacza liczbę biletów dla dzieci, a y liczbę biletów dla dorosłych, otrzymujemy równania `x + y = 7` i `2x + 3y = 18`. Sprzedano trzy bilety dla dzieci i cztery dla dorosłych. Podstaw te liczby do obu równań. Liczba biletów wynosi `3 + 4 = 7`, a kwota ze sprzedaży to `2 × 3 + 3 × 4 = 18`.

## Eliminacja krok po kroku

W macierzy rozszerzonej każdy wiersz odpowiada jednemu równaniu. Ostatnia kolumna zawiera prawe strony równań. W metodzie Gaussa–Jordana można zamienić dwa wiersze miejscami, podzielić wiersz przez liczbę różną od zera lub dodać wielokrotność jednego wiersza do innego. Każda z tych operacji zachowuje zbiór rozwiązań.

W przykładzie z biletami zapis `R2 ← R2 − 2 × R1` oznacza, że od drugiego wiersza odejmujemy dwukrotność pierwszego. Otrzymujemy `y = 4`. Po odjęciu tej wartości od 7 otrzymujemy `x = 3`.

## Ile rozwiązań ma układ równań?

- **Jedno rozwiązanie** oznacza, że każda niewiadoma ma jednoznacznie określoną wartość.
- **Brak rozwiązań** oznacza, że w jednym z wierszy pojawia się sprzeczność, np. `0 = 3`.
- **Nieskończenie wiele rozwiązań** występuje wtedy, gdy co najmniej jedna zmienna jest swobodna i nie ma sprzeczności. W układzie `x + y = 7` i `2x + 2y = 14` za y można przyjąć dowolną liczbę rzeczywistą t. Wtedy `x = 7 − t`.
