## Jak wyeksportować historię przeglądarki do CSV

Użyj kopii własnego profilu przeglądarki na komputerze. Najpierw znajdź folder profilu, a przed skopiowaniem bazy całkowicie zamknij przeglądarkę. Ostatnie wizyty mogą inaczej pozostać w osobnym dzienniku write-ahead. Otwórz ponownie narzędzie i wybierz kopię.

- **Chrome lub Edge** — Znajdź Profile Path pod `chrome://version` lub `edge://version`. Skopiuj z folderu plik `History` bez rozszerzenia.
- **Firefox** — Otwórz `about:support` i znajdź folder profilu. Skopiuj `places.sqlite`. Eksportowane są tylko wizyty, bez zakładek.

Dla JSON z Google Takeout użyj [Konwerter historii Chrome na CSV](../chrome-history-to-csv-converter/). Dla zakładek wyeksportowanych jako HTML użyj [Konwerter zakładek na CSV](../bookmarks-to-csv-converter/).

## Co oznacza wiersz?

Każda zarejestrowana wizyta ma jeden wiersz, od najnowszej. Dwie wizyty na tej samej stronie dają dwa wiersze. Tytuł pochodzi z rekordu strony i mógł się zmienić od wizyty. Wizyta wskazuje moment otwarcia strony, a nie czas pobytu.

Konwerter uwzględnia różne daty początkowe Chromium i Firefoksa. Przykładowa wartość `visited_utc` to `2024-01-01T00:00:00.123456Z`. Zaimportuj tę kolumnę jako tekst w Excelu, aby zachować sześć cyfr ułamkowych. Grupuj według `hostname`, aby policzyć wizyty dla każdego hosta.

## Przed udostępnieniem CSV

Baza pozostaje w przeglądarce. CSV zawiera pełne adresy, które mogą obejmować hasła wyszukiwania, prywatne linki lub dane konta. Przed udostępnieniem sprawdź `url` i `title` w [edytorze CSV](../csv-editor/). Tekst, który może zostać uznany za formułę arkusza, otrzymuje apostrof na początku.
