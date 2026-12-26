## Jak połączyć arkusze Excel w jeden

Otwórz skoroszyt XLSX i wybierz arkusze do połączenia. Sprawdź liczbę wierszy i pierwszy rekord każdego arkusza. Jeśli chcesz ustalić pochodzenie wierszy, dodaj nazwy arkuszy źródłowych, a następnie pobierz skoroszyt.

Wiersze zachowują kolejność arkuszy. Duplikaty pozostają w wyniku. Aby najpierw połączyć osobne pliki, użyj narzędzia [łączenia plików Excel](../merge-excel-files/). Aby podzielić skoroszyt, użyj [narzędzia do dzielenia skoroszytów Excel](../excel-workbook-splitter/).

## Co się dzieje, gdy kolumny się różnią?

Pierwszy niepusty wiersz każdego arkusza zawiera nagłówki. Jeśli styczeń ma `ID, Item, Units`, a luty `Item, ID, Region`, wynik zawiera `ID, Item, Units, Region`. Identyfikatory trafią do tej samej kolumny, a brakujące pola pozostaną puste. Opcjonalna kolumna `source_sheet` wskazuje arkusz źródłowy; przy konflikcie nazw dodawany jest sufiks.

Używaj jednej tabeli na arkusz i unikalnych nagłówków tekstowych. Spacje na początku i końcu są ignorowane, ale `SKU` i `sku` to różne kolumny. Usuń wiersze tytułowe, rozłącz scalone komórki i nazwij kolumny bez nagłówków. Puste wiersze są pomijane. Odznacz arkusze podsumowań, aby sumy nie trafiły do danych.

## Co zawiera pobrany plik?

Nowy XLSX zawiera wartości i formaty liczb. Formuły stają się ostatnimi zapisanymi wynikami. Jeśli wyników brakuje lub są nieaktualne, przelicz i zapisz skoroszyt w Excelu. Wykresy, style, komentarze i linki są pomijane.

Ukryte arkusze są wykluczane. **Ukryte wiersze i kolumny wybranych arkuszy stają się widoczne.** Sprawdź wynik przed udostępnieniem. Skoroszyt jest przetwarzany lokalnie w przeglądarce.
