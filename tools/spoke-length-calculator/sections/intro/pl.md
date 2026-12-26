## Pomiar obręczy i piasty

Wszystkie wymiary podawaj w milimetrach. **Efektywna średnica obręczy (ERD)** to średnica między planowanymi końcami dwóch przeciwległych szprych. Sprawdź, czy wartość producenta uwzględnia używane nyple i podkładki. Aby ją zmierzyć, włóż dwie szprychy o znanej długości w przeciwległe otwory, wkręć nyple na docelową głębokość, przyciągnij szprychy do siebie i dodaj odstęp między wewnętrznymi stronami ich zagięć do sumy ich długości.

**Średnicę podziałową kołnierza (PCD)** mierz między środkami przeciwległych otworów tego samego kołnierza. Średnica otworu to szerokość jednego otworu. Dla każdej strony zmierz wzdłuż osi odległość od środka między powierzchniami styku piasty z hakami do płaszczyzny środkowej kołnierza. Tylna kaseta często zostawia mniej miejsca po prawej stronie.

## Koło 32-szprychowe na trzy krzyże

Dla ERD 600 mm i otworów piasty 2,6 mm wpisz 32 szprychy i po 3 skrzyżowania na stronę. Lewy kołnierz o PCD 58 mm i odległości od środka 35 mm daje **290,9 mm**. Prawy o PCD 52 mm i odległości 18 mm daje **290,3 mm**. Na każdą stronę przypada 16 szprych.

Dla każdej strony `R = ERD / 2`, `r = PCD / 2`, `d` to odległość od środka, a `h` to średnica otworu piasty. Kąt w stopniach to `a = 360 × liczba skrzyżowań / liczba szprych na stronę`. [Twierdzenie cosinusów](/pl/tools/triangle-calculator/) daje odległość w płaszczyźnie. Po uwzględnieniu odległości osiowej i odjęciu promienia otworu otrzymujemy `√(R² + r² − 2Rr cos(a) + d²) − h/2`.

## Wybór długości do zamówienia

Obliczenie zakłada równomierne rozmieszczenie otworów i zwykły naprzemienny zaplot. Zero skrzyżowań oznacza zaplot radialny. Nawet przy kącie mieszczącym się w limicie obliczenia 90° główki sąsiednich szprych mogą ze sobą kolidować. Przestrzegaj zaleceń producenta piasty, szczególnie dla hamulców tarczowych i kół napędzanych.

Przed zaokrągleniem porównaj wynik z dostępnymi długościami i sprawdź zazębienie gwintu w nyplach. Piasty na proste szprychy, obręcze asymetryczne i nierówne liczby szprych wymagają innej geometrii. Do porównania przełożeń użyj [kalkulatora przełożeń rowerowych](/pl/tools/bike-gear-calculator/).
