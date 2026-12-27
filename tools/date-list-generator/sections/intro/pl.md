## Jak wyświetlić wszystkie daty między dwiema datami

Wybierz datę początkową i końcową. Pozostaw **Dni** i odstęp **1**, aby otrzymać każdy dzień kalendarzowy, albo wybierz **Tygodnie** i wpisz **2**, aby uzyskać daty co dwa tygodnie od daty początkowej. Data końcowa pojawi się tylko wtedy, gdy pasuje do harmonogramu. Aby wyświetlić tylko dni od poniedziałku do piątku lub weekendy, wybierz odpowiednie dni tygodnia.

Na przykład dla zakresu od piątku `2026-05-01` do wtorku `2026-05-05` opcja **Od poniedziałku do piątku** zwraca 1, 4 i 5 maja. Święta są uwzględniane. Aby policzyć dni robocze z wyłączeniem określonych świąt, użyj [kalkulatora dni roboczych](../business-days-calculator/).

## Co dzieje się 29., 30. lub 31. dnia miesiąca?

Daty miesięczne zachowują pierwotny dzień miesiąca. Lista rozpoczynająca się od `2024-01-31` zawiera następnie `2024-02-29`, `2024-03-31` i `2024-04-30`. Jeśli zaczniesz od 30 kwietnia, następną datą będzie 30 maja, choć 30 kwietnia jest ostatnim dniem miesiąca. Aby sprawdzić bardziej złożone reguły kalendarza, użyj [testera RRULE](../rrule-tester/).

## Wklej daty do programu Excel lub Arkuszy Google

Domyślny format `YYYY-MM-DD` zachowuje kolejność lat, miesięcy i dni podczas sortowania jako tekst. Data `03/04/2026` może oznaczać 4 marca lub 3 kwietnia, zależnie od ustawień regionalnych. Przed wklejeniem ustaw format kolumny docelowej na tekst, aby zachować dokładny zapis.

Dodaj kolumnę dnia tygodnia, aby umieścić nazwę dnia po tabulatorze. Skopiuj listę lub pobierz plik tekstowy UTF-8 z jedną datą w wierszu. Lista może zawierać do 10 000 dat. Daty uwzględniają gregoriańskie lata przestępne i nie przesuwają się przy zmianie czasu letniego.
