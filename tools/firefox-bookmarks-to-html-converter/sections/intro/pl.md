## Znajdź kopię zakładek Firefox

Jeśli masz profil Firefoksa, otwórz `about:support` i folder profilu. W `bookmarkbackups` znajdź plik taki jak `bookmarks-2026-04-15_120_example.jsonlz4` i skopiuj go przed rozpoczęciem. Zadziała też ręczna kopia zakładek `.json`. Plik sesji, np. `recovery.jsonlz4`, zawiera karty i nie nadaje się do tego celu.

## Konwertuj i importuj

Wybierz lub upuść kopię, sprawdź liczbę i podgląd, a następnie pobierz HTML. Podgląd pokazuje do 20 linków; plik zawiera wszystkie obsługiwane linki, duplikaty i hierarchię folderów.

W Firefoksie otwórz **Zarządzaj zakładkami → Importowanie i kopie zapasowe → Importuj zakładki z pliku HTML**. [Import HTML](https://support.mozilla.org/pl/kb/import-bookmarks-html-file) dodaje zakładki; [Przywracanie](https://support.mozilla.org/pl/kb/restore-bookmarks-from-backup-or-move-them) zastępuje obecną kolekcję. Dwukrotny import może utworzyć duplikaty. HTML można też zaimportować w Chrome lub Edge.

## Zawartość i prywatność

Zachowane są kolejność folderów, tytuły, adresy HTTP i HTTPS oraz prawidłowe daty utworzenia. Pomijane są separatory, wyszukiwania wewnętrzne, inne schematy URL i linki z danymi logowania; etykiety, słowa kluczowe i ikony nie są uwzględniane. Przetwarzanie odbywa się lokalnie. Chroń oba pliki: adresy mogą zawierać dane osobowe lub tokeny dostępu.

Do arkusza użyj [Zakładki do CSV](../bookmarks-to-csv-converter/) z pobranym HTML. Dla pliku profilu Chromium `Bookmarks` lub `Bookmarks.bak` użyj [Zakładki Chrome do HTML](../chrome-bookmarks-to-html-converter/).
