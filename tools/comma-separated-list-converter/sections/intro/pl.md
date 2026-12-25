## Jak zamienić kolumnę na listę rozdzielaną przecinkami?

Wklej kolumnę kodów produktów z Excela lub Arkuszy Google. Na wejściu wybierz **Jeden element na wiersz**, a na wyjściu **Przecinek (,)**. Z trzech wierszy `0012`, `0085` i `0012` powstanie lista `0012,0085,0012`. Kolejność, zera na początku kodów i duplikaty zostaną zachowane.

Przycisk **Zamień separatory miejscami** odwraca kierunek konwersji bez zmiany tekstu źródłowego. Aby wkleić elementy do kolejnych komórek w jednym wierszu arkusza, wybierz tabulator jako separator wyjściowy. Jeśli chcesz zamienić wiersze z kolumnami w całej tabeli, skorzystaj z narzędzia [Transpozycja CSV](/pl/tools/csv-transposer/).

## Jak podzielić listę, gdy nazwy zawierają przecinki?

Na wejściu wybierz **Przecinek (,)**, a na wyjściu **Jeden element na wiersz**. Z listy `"Lee, Sam",Robin` powstaną dwa wiersze. W pierwszym znajdzie się `Lee, Sam`, a w drugim `Robin`. Cudzysłów otwierający umieść na samym początku pola. Jeśli w treści takiego pola występuje znak podwójnego cudzysłowu, wpisz go dwa razy, jak w przykładzie `"Size ""M"""`.

W trybie **Jeden element na wiersz** konwerter traktuje każdy wiersz jako zwykły tekst. Przy innych separatorach rozpoznaje pola w cudzysłowach i łączy wiersze w kolejności, w jakiej występują. Jeśli element w cudzysłowach zajmuje kilka wierszy, wybierz na wyjściu separator inny niż koniec wiersza, aby zachować cały element w jednym polu.

## Jak zachować lub usunąć puste elementy?

Domyślnie konwerter usuwa spacje na początku i końcu każdego elementu oraz pomija puste elementy. Aby zachować puste pole w `A,,C`, wyłącz opcję **Pomiń puste elementy**. Jeśli chcesz zachować wcięcia, wyłącz też usuwanie spacji. Do sortowania wierszy lub usuwania duplikatów służy narzędzie [Sortowanie wierszy tekstu](/pl/tools/text-line-sorter/).

Jeśli wklejasz do arkusza dane z niezaufanego źródła, najpierw ustaw format komórek na zwykły tekst. Niektóre arkusze kalkulacyjne traktują wartości zaczynające się od `=` jako formuły.
