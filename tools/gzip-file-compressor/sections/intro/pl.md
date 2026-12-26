## Jak skompresować plik do .gz

Wybierz plik lub upuść go w polu z przerywaną ramką. Kompresja rozpocznie się automatycznie. Porównaj rozmiary i pobierz wynik. Na przykład `access.log` zmieni się w `access.log.gz`. Oryginalny plik pozostanie bez zmian.

Gzip kompresuje bezstratnie. Dekompresja przywraca każdy bajt, w tym znaki końca wiersza i oryginalne kodowanie tekstu. Nazwa pobranego pliku zachowuje oryginalne rozszerzenie, ale to narzędzie nie zapisuje nazwy pliku źródłowego w nagłówku gzip. Aby otworzyć plik `.gz`, użyj [przeglądarki archiwów](/pl/tools/archive-viewer/) lub uruchom `gunzip access.log.gz` w terminalu.

## Kiedy gzip oszczędza miejsce?

Dzienniki, eksporty CSV, pliki JSON i zasoby stron często zawierają powtarzający się tekst. Gzip używa DEFLATE do wydajnego kodowania powtarzających się sekwencji. Jeśli plik CSV o rozmiarze 10 MB skompresuje się do 2 MB, oszczędność wynosi 8 MB, czyli 80%. Mały plik może się powiększyć, ponieważ gzip dodaje nagłówek i stopkę. Obrazy JPEG, filmy i archiwa ZIP są już skompresowane, więc zwykle zmniejszają się nieznacznie.

Pliki są przetwarzane lokalnie. Przeglądarka potrzebuje miejsca na skompresowany wynik, więc bardzo duże pliki mogą przekroczyć dostępne zasoby urządzenia.

## Gzip, ZIP czy TAR.GZ?

Użyj gzip, gdy usługa wymaga pojedynczego pliku `.gz`. Aby udostępnić kilka plików wraz z nazwami i folderami, użyj [kreatora ZIP](/pl/tools/zip-creator/). Aby otrzymać `.tar.gz`, najpierw połącz pliki w archiwum TAR, a następnie skompresuj tutaj plik `.tar`. Zmiana nazwy pliku ZIP na `.gz` nie konwertuje go.
