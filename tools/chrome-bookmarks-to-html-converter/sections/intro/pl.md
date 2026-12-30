## Jak zamienić kopię profilu przeglądarki w plik do importu

Jeśli masz kopię starego profilu Chrome lub Edge, możesz przenieść zakładki bez otwierania profilu. Wybierz jeden plik `Bookmarks` lub `Bookmarks.bak`, sprawdź podgląd i pobierz `bookmarks.html`. Konwersja odbywa się lokalnie.

### Który plik wybrać?

- Pracuj na kopii. W folderze profilu Chromium, takim jak `Default` lub `Profile 1`, znajdź plik `Bookmarks` bez rozszerzenia. W uruchomionej przeglądarce ścieżkę profilu sprawdzisz na stronie `chrome://version` lub `edge://version`.
- Jeśli istnieje plik `Bookmarks.bak`, może zawierać wcześniejszą wersję. Otwórz oba pliki osobno i porównaj. Można odzyskać tylko linki, które nadal znajdują się w wybranym pliku.
- Eksport HTML można zaimportować bezpośrednio. Do listy adresów URL lub arkusza kalkulacyjnego użyj [generatora zakładek HTML](../bookmarks-html-generator/).

### Importowanie pliku HTML

W przeglądarce docelowej otwórz menedżera zakładek lub ulubionych. Wybierz import z pliku HTML i wskaż pobrany plik. Powtórzenie importu może utworzyć duplikaty.

Plik zachowuje strukturę folderów i kolejność linków. Ten sam link w dwóch folderach pozostanie w obu. Uwzględniane są tylko linki HTTP i HTTPS. Błędne wpisy, polecenia przeglądarki, pliki lokalne i linki z osadzoną nazwą użytkownika lub hasłem są pomijane. Chroń plik, bo tytuły i adresy mogą zawierać prywatne dane. Do analizy w arkuszu użyj [konwertera zakładek na CSV](../bookmarks-to-csv-converter/).
