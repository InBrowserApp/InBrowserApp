## Jak zamienić wszystkie wystąpienia

Wklej tekst źródłowy i wpisz słowo, frazę lub kilka wierszy w polu **Znajdź**. Nowy tekst wpisz w polu **Zamień na**. Liczba dopasowań i wynik aktualizują się podczas pisania. Sprawdź podgląd i skopiuj wynik. Tekst źródłowy pozostaje na miejscu podczas próbowania różnych zamian.

- **Zaktualizuj linki.** Znajdź `old.example` i zamień na `new.example`, aby zmienić domenę na liście adresów URL bez zmiany ścieżek. Kropka pasuje tylko do kropki.
- **Usuń powtarzaną etykietę.** Znajdź `TODO: ` wraz ze spacją i pozostaw pole zamiany puste. Uwzględnij też znak nowego wiersza, jeśli chcesz usunąć cały wiersz wraz z separatorem.
- **Wstaw cenę.** Zamień `[price]` na `$10`. Nawiasy kwadratowe i znaki dolara są zwykłymi znakami. Aby wstawić nowy wiersz, naciśnij Enter w polu.

## Które dopasowania są zmieniane?

Opcja **Uwzględnij wielkość liter** jest domyślnie włączona. Wyłącz ją, aby zamienić zarówno `Blue`, jak i `blue`. Dopasowania mogą występować wewnątrz dłuższych słów, więc wyszukanie `blue` znajdzie też początek `blueberry`. Wyszukiwanie przebiega od lewej do prawej bez nakładania. Zamiana `aa` na `X` w `aaa` daje `Xa`. Narzędzie nie przeszukuje ponownie wstawionego tekstu.

Do całych słów, wzorców i grup przechwytujących użyj [testera i zamiennika wyrażeń regularnych](/pl/tools/regex-tester-replacer/). Aby obejrzeć zmiany obok siebie, porównaj oryginał i wynik w [porównywaniu tekstu](/pl/tools/text-diff/).
