## Jak wyeksportować zakładki przeglądarki do arkusza

W Chrome otwórz menedżera zakładek i wybierz z menu **Eksportuj zakładki**. W Edge otwórz Ulubione i wybierz **Eksportuj ulubione**. W Firefoksie otwórz bibliotekę zakładek i użyj **Importowanie i kopie zapasowe**, aby wyeksportować zakładki do HTML. Wybierz HTML zamiast kopii zapasowej Firefoksa w JSON.

Upuść tutaj plik HTML w UTF-8, sprawdź podgląd i pobierz CSV. Otwórz go w Excelu, Numbers lub Google Sheets, aby sortować według folderu lub znaleźć powtarzające się adresy URL. Konwerter czyta plik lokalnie, bez odwiedzania zapisanych stron i ładowania ikon zakładek. CSV może zawierać prywatne linki, więc sprawdź go przed udostępnieniem.

## Co zawiera CSV?

Każda zakładka internetowa zajmuje jeden wiersz w pierwotnej kolejności. Nagłówki to `URL`, `Title`, `Folder` i `AddedUTC`. Na przykład zakładka w folderze Standards wewnątrz Work ma ścieżkę `Work/Standards`. Linki na najwyższym poziomie mają pusty folder. Powtarzające się adresy pozostają w pliku, nawet gdy tytuły są takie same.

W nazwach folderów `/` zmienia się na `~1`, a `~` na `~0`. Generator zakładek przywraca te znaki na podstawie dodatkowej kolumny `FolderEncoding`.

Konwerter odczytuje `ADD_DATE` jako sekundy Unix i zapisuje znacznik czasu UTC, jeśli jest dostępny. Brakujące daty pozostają puste. Przed tytułami i ścieżkami mogącymi rozpoczynać formułę arkusza dodawany jest apostrof.

## Które wpisy są pomijane?

Konwerter przyjmuje linki HTTP i HTTPS bez osadzonych danych logowania. Pomija bookmarklety, pliki lokalne i strony ustawień przeglądarki. Puste foldery i separatory nie tworzą wierszy. Limit pliku wynosi 20 MiB. Duży eksport z długimi powtarzającymi się ścieżkami może też przekroczyć limit wynikowy.

Aby po edycji arkusza utworzyć plik do importu w przeglądarce, użyj [generatora HTML zakładek](/pl/tools/bookmarks-html-generator/). Aby zebrać linki ze zwykłej strony internetowej, użyj [ekstraktora linków HTML](/pl/tools/html-link-extractor/).
