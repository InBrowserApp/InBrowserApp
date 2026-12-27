## Przeliczanie ewidencji czasu na godziny dziesiętne

Wklej jeden czas trwania w każdym wierszu. W tej samej kolumnie możesz mieszać godziny i minuty, czas z sekundami oraz godziny dziesiętne. Skopiuj wybraną kolumnę wyników do arkusza. Puste wiersze pozostają na miejscu, a każdy wiersz jest przeliczany osobno.

Na przykład **7:30 to 7,5 godziny**, ponieważ 30 minut to pół godziny. Wpisanie dziesiętnego 7,30 oznacza 7 godzin i 18 minut. Dwukropek rozdziela jednostki czasu, a separator dziesiętny oznacza część godziny.

## Jak przeliczać w obie strony

- **Czas na liczbę dziesiętną**: podziel minuty przez 60, a sekundy przez 3 600 i dodaj do godzin. Dla `2:15:36` wynik to `2 + 15/60 + 36/3600 = 2,26` godziny.
- **Liczba dziesiętna na czas**: pomnóż przez 3 600 i zaokrąglij do najbliższej sekundy. Dla 7,25 godziny 26 100 sekund daje `7:15:00`.
- **Długie zmiany i korekty**: `27:15` daje 27,25 godziny, a odjęcie `-0:30` daje −0,5 godziny. W arkuszach użyj formatu czasu trwania `[h]:mm:ss`, aby wyświetlać ponad 24 godziny.

## Zaokrąglanie do rozliczeń i płac

Kolumna dziesiętna używa maksymalnie wybranej liczby miejsc. Cztery miejsca zachowują pełne sekundy przy przeliczeniu zwrotnym. Przy dwóch miejscach minuta zaokrągla się do 0,02 godziny, co po przeliczeniu daje 72 sekundy. Kolumna czasu zawsze używa pierwotnego wpisu.

Jeśli potrzebujesz sumy, użyj [dodawania czasu](/pl/tools/time-adder/) przed zaokrągleniem. Dla godzin rozpoczęcia i zakończenia z przerwami użyj [kalkulatora czasu pracy](/pl/tools/work-hours-calculator/).
