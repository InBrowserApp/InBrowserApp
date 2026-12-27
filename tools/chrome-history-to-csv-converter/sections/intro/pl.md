## Jak wyeksportować historię Chrome do CSV

W Google Takeout wybierz Chrome i uwzględnij historię. Pobierz i rozpakuj archiwum, a następnie wybierz JSON historii w folderze Chrome. Często nazywa się `History.json`. Konwerter szuka tablicy `Browser History`, więc nazwa pliku może być inna. Nie czyta ZIP, bazy profilu Chrome ani eksportu Google My Activity.

Sprawdź podgląd i pobierz CSV. Każde odwiedziny zajmują wiersz w pierwotnej kolejności; powtórzenia pozostają osobne. W Excelu lub innym arkuszu grupuj według `hostname`, aby liczyć odwiedziny, lub sortuj według `visited_utc`, aby odtworzyć chronologię. Odwiedziny nie mierzą czasu na stronie.

## Co oznaczają kolumny?

- `visited_utc` przelicza `time_usec` z mikrosekund od epoki Unix. Na przykład `1704067200123456` staje się `2024-01-01T00:00:00.123456Z`. Zaimportuj obie kolumny jako tekst, aby zachować wszystkie cyfry w Excelu.
- `hostname` zachowuje subdomeny. Dla `https://docs.example.org/guide` jest to `docs.example.org`. Adresy bez rozpoznawalnego hosta pozostawiają pustą komórkę i nie liczą się do unikalnych hostów.
- `title` i `url` identyfikują stronę. `page_transition` opisuje sposób zapisania odwiedzin przez Chrome, np. `LINK` lub `TYPED`. Brakujące tytuły i przejścia pozostają puste.

## Czy historia przeglądania jest prywatna?

Przetwarzanie odbywa się lokalnie. Konwerter nie pobiera stron ani ikon i pomija identyfikatory klienta. CSV UTF-8 używa przecinków i poprzedza apostrofem tekst mogący przypominać formułę. Przed udostępnieniem sprawdź pełne URL i tytuły: mogą zawierać wyszukiwania, prywatne linki lub dane konta.

Dla zapisanych zakładek użyj [Zakładki do CSV](/pl/tools/bookmarks-to-csv-converter/). Aby przefiltrować wiersze przed udostępnieniem, otwórz wynik w [edytorze CSV](/pl/tools/csv-editor/).
