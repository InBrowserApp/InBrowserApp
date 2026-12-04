## Otwieranie pliku HDF5

Wybierz **Otwórz plik HDF5** lub upuść plik `.h5` albo `.hdf5` w obszarze przeglądarki. HDF5 przechowuje dane naukowe i inżynieryjne w hierarchii grup i zbiorów danych. Rozwiń grupę w sekcji **Zawartość pliku**, aby znaleźć jej zbiory danych, lub wybierz grupę główną, aby sprawdzić atrybuty pliku.

## Odczytywanie atrybutów i fragmentów tablic

Wybierz zbiór danych, aby zobaczyć jego typ danych i wymiary. W sekcji **Atrybuty** możesz sprawdzić metadane, takie jak jednostki, etykiety i opisy, wraz z zapisanymi wartościami. Karta **Dane** pokazuje niewielki fragment tablicy. W przypadku tablic o co najmniej trzech wymiarach wpisz indeks dla każdej początkowej osi, a za pomocą pól **Pierwszy wiersz** i **Pierwsza kolumna** wybierz zakres w dwóch ostatnich wymiarach. Wybierz **Odczytaj fragment**, aby zaktualizować tabelę. Indeksy zaczynają się od zera.

## Przeglądanie pliku na urządzeniu

Przeglądarka plików działa w wątku worker przeglądarki i odczytuje wybrane części pliku na Twoim urządzeniu. Obsługuje typowe dane liczbowe, tekstowe i złożone HDF5, w tym zbiory danych skompresowane za pomocą gzip. Odnośniki do innych plików pokazują swoje cele. W przypadku zbiorów danych wymagających dodatkowego filtra lub danych z innego pliku mogą być widoczne tylko metadane.
