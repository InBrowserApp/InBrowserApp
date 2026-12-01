## Otwieranie chmury punktów LAS lub LAZ

Otwórz plik `.las` lub `.laz` z pomiarów LiDAR, nalotu dronem lub skanowania 3D. LAZ to skompresowana wersja LAS. Przed redukcją zobaczysz liczbę punktów w pliku źródłowym. Wypróbuj przykładowe dane terenu, aby sprawdzić obie metody na tej samej chmurze.

## Wybór metody zmniejszenia liczby punktów

**Zachowaj co N-ty punkt** próbkuje punkty w kolejności zapisu w pliku. Wartość 4 zachowuje pierwszy punkt, a następnie co czwarty punkt. Wybierz tę metodę, jeśli potrzebujesz przewidywalnej redukcji przed analizą lub wizualizacją mniejszej chmury.

**Zachowaj jeden punkt na woksel** grupuje punkty w trójwymiarowej siatce. W każdym zajętym sześcianie pozostaje pierwszy punkt z pliku. Większy woksel usuwa więcej punktów z gęstych obszarów. Podaj rozmiar w jednostkach współrzędnych pliku. Wartość 1 oznacza sześcian o boku jednego metra, jeśli współrzędne źródłowe zapisano w metrach.

## Eksport zredukowanej chmury punktów do LAS

Porównaj liczby zachowanych i usuniętych punktów. Pobierz wynik jako nieskompresowany plik `.las`. Plik zachowuje oryginalne współrzędne wybranych punktów, klasyfikację, intensywność, kolor, jeśli jest dostępny, oraz dodatkowe atrybuty. Narzędzie zachowuje źródłowy układ współrzędnych, jeśli go zapisano, i przelicza liczbę punktów oraz zasięg chmury. Wynikowy plik LAS może być większy od skompresowanego pliku LAZ.

## Obsługiwane pliki LAS i LAZ

Narzędzie obsługuje wersje LAS od 1.0 do 1.4 z formatami punktów 0–3 i 6–8. Do obsługi formatów rejestrujących przebieg fali potrzebne jest narzędzie, które przetwarza takie dane. Jeśli plik używa trybu zgodności LASzip, najpierw wyeksportuj go w natywnym formacie punktów LAS. Redukcja odbywa się na Twoim urządzeniu. Przetwarzanie dużych chmur trwa dłużej. Możesz je przerwać i zmienić ustawienia próbkowania w dowolnym momencie.
