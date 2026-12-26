## Jak stworzyć skalę typograficzną dla strony?

Zacznij od rozmiaru tekstu głównego. Wypróbuj mnożnik 1,125, jeśli etykiety i akapity mają się nieznacznie różnić, lub 1,25, by wyraźniej odróżnić nagłówki. Wybierz liczbę stopni powyżej i poniżej bazy. Wpisz prawdziwy nagłówek i porównaj rozmiary, korzystając z czcionek dostępnych w przeglądarce.

## Jak działa mnożnik?

Przy każdym kroku w górę pomnóż rozmiar przez mnożnik, a przy kroku w dół podziel przez niego. Wzór to `size = base × ratio^step`. Dla bazy 16 px i mnożnika 1,25 kolejne rozmiary to 20 px i 25 px. Stopień poniżej bazy daje 12,8 px. Sprawdź czytelność małego tekstu przy docelowym powiększeniu.

## Jak używać zmiennych CSS?

Rozmiar pisma elementu głównego html może się różnić od bazowego rozmiaru tekstu. Przy 16 px na elemencie html wartość 20 px odpowiada `1.25rem`. Po zmianie na 20 px te same 20 px to `1rem`. Do porównania pojedynczych wartości służy [Konwerter PX, REM i EM](../px-rem-em-converter/).

Wklej blok `:root` do arkusza stylów. Użyj `font-size: var(--step-0);` dla tekstu głównego i `font-size: var(--step-2);` dla nagłówka, jeśli skala zawiera ten stopień. Stopnie ujemne mają nazwy takie jak `--step--1`. Zmienne nie zmieniają rozmiaru pisma elementu html. Aby nagłówek rósł wraz z szerokością okna, użyj narzędzia [Kalkulator CSS clamp()](../css-clamp-calculator/) do interpolacji między dwoma rozmiarami.
