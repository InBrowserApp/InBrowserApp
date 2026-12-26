## Zamień listę adresów URL na zakładki przeglądarki

Wklej po jednym pełnym adresie w wierszu lub otwórz plik TXT, CSV albo TSV w kodowaniu UTF-8. Na zwykłej liście każdy URL staje się tytułem zakładki. Aby nadać nazwy i uporządkować linki w folderach, skopiuj tabelę z Excel lub Google Sheets razem z wierszem nagłówków.

### Zamiana CSV na zakładki z folderami

Użyj nazw kolumn `URL`, `Title` i `Folder` w dowolnej kolejności. Wymagana jest tylko kolumna `URL`. Oddzielaj kolumny przecinkami, średnikami lub tabulatorami. W pliku rozdzielanym przecinkami ujmij tytuł zawierający przecinek w cudzysłów.

```csv
URL,Title,Folder
https://example.org/guide,"Guide, part 1",Work/Reading
https://example.org/news,News,Work
```

Powstanie folder Work z zakładką News oraz podfolder Reading z przewodnikiem. Oddzielaj nazwy folderów znakiem `/`; można użyć do 20 poziomów. Puste pole folderu tworzy zakładkę na najwyższym poziomie. Te same ścieżki korzystają ze wspólnego folderu. Powtórzone adresy URL są zachowywane, aby zasób mógł znaleźć się w różnych folderach.

### Import pobranego pliku HTML

Przed pobraniem `bookmarks.html` sprawdź pominięte rekordy. Akceptowane są tylko pełne adresy HTTP i HTTPS bez danych logowania. Podgląd pokazuje do 50 zakładek, a pobrany plik zawiera wszystkie zaakceptowane zakładki w formacie Netscape Bookmarks HTML.

W Chrome lub Edge na komputerze otwórz menedżera zakładek lub ulubionych i wybierz import z pliku HTML. W Firefox otwórz zarządzanie zakładkami, a następnie importowanie i kopie zapasowe oraz import zakładek z HTML. Ponowny import może utworzyć duplikaty.

Aby zebrać adresy z notatek, [wyodrębnij adresy URL z tekstu](/pl/tools/url-extractor/). Przed importem sprawdź tabelę w [edytorze CSV](/pl/tools/csv-editor/).
