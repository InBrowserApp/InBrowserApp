## Otwieranie pliku NetCDF Classic

Wybierz **Otwórz plik NetCDF** lub upuść plik `.nc` w obszarze przeglądarki. CDF-1 i CDF-2 to popularne formaty danych meteorologicznych, oceanograficznych i innych danych naukowych zapisanych na siatce. Wybierz **Wypróbuj przykład**, aby przejrzeć niewielki zestaw obserwacji oceanograficznych. Przeglądarka odczytuje nagłówek pliku i krótkie próbki wartości lokalnie, w Twojej przeglądarce internetowej.

## Sprawdzanie zmiennych, wymiarów i atrybutów

W sekcji **Zmienne** wybierz zmienną, aby zobaczyć jej typ danych, kolejność wymiarów, kształt i atrybuty. Jednostki i opisy są często przechowywane jako atrybuty. W sekcji **Wymiary** sprawdzisz długość każdego wymiaru i rozpoznasz wymiar nieograniczony, na przykład oś czasu, która może rosnąć wraz z dodawaniem obserwacji. Otwórz **Atrybuty globalne**, aby zobaczyć informacje o całym pliku, takie jak tytuł, źródło i stosowane konwencje.

## Interpretacja zapisanych wartości

Sekcja **Zapisane wartości** pokazuje próbkę z początku zmiennej w kolejności zapisu w pliku. Wartości są wyświetlane w postaci, w jakiej zostały zapisane. W przypadku zmiennej spakowanej jej atrybuty mogą określać, jak interpretować zapisane liczby za pomocą `scale_factor`, `add_offset` i `_FillValue`. Przeglądarka odczytuje kodowania CDF-1 i CDF-2 formatu NetCDF Classic. NetCDF-4 i CDF-5 używają innych kodowań.
