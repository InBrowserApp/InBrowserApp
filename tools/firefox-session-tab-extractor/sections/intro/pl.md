## Jak znaleźć kopię zapasową sesji Firefoksa

Jeśli Firefox uruchamia się bez Twoich kart, wypróbuj najpierw opcję **Historia → Przywróć poprzednią sesję**. Jeśli masz kopię zapasową i chcesz zachować obecne okna, możesz wyodrębnić zapisane adresy jako zakładki. Narzędzie odczytuje wybrany plik i pozostawia profil Firefoksa bez zmian.

Na komputerze wpisz w Firefoksie `about:support` i otwórz folder profilu. W folderze `sessionstore-backups` poszukaj plików takich jak `recovery.jsonlz4`, `recovery.baklz4` i `previous.jsonlz4`. Po zamknięciu Firefoksa w folderze profilu może też znajdować się plik `sessionstore.jsonlz4`. Przed ponownym uruchomieniem przeglądarki skopiuj pliki w bezpieczne miejsce, ponieważ nowsze sesje mogą nadpisać kopie zapasowe.

## Które karty można odzyskać?

Wybierz jedną kopię lub nieskompresowaną sesję Firefoksa w formacie JSON. Podgląd pokazuje do 20 kart. Każde zapisane okno otrzymuje osobny numerowany folder, na przykład `Firefox 1`. Jeśli w jednej karcie otworzysz kolejno strony A, B i C, a potem wrócisz do B, w eksporcie pojawi się tylko B. Dwie karty ze stroną B dadzą dwie zakładki.

Eksport zachowuje linki HTTP i HTTPS w kolejności kart. Pomija strony wewnętrzne, pliki lokalne i adresy URL zawierające dane logowania. Nie obejmuje zamkniętych kart i okien, okien prywatnych ani pozostałej historii poszczególnych kart. Plik HTML nie przywróci zalogowanych sesji, formularzy ani grup kart.

## Jak otworzyć odzyskane strony

Pobierz `bookmarks.html`. W Firefoksie wybierz **Zarządzaj zakładkami → Importowanie i kopie zapasowe → Importuj zakładki z pliku HTML**. Import dodaje zakładki. Dwukrotny import tworzy duplikaty. Chroń kopię zapasową i plik HTML przed dostępem innych osób, ponieważ tytuły stron i adresy URL mogą zawierać dane osobowe.

Plik z folderu `bookmarkbackups` zawiera zapisane zakładki zamiast otwartych kart. Do takiego pliku użyj [konwertera zakładek Firefoksa](/pl/tools/firefox-bookmarks-to-html-converter/). Aby uzyskać listę odzyskanych linków do arkusza kalkulacyjnego, przetwórz pobrany plik HTML za pomocą [konwertera zakładek na CSV](/pl/tools/bookmarks-to-csv-converter/).
