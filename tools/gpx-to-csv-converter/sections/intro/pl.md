## Jak przekonwertować GPX na CSV

Wybierz lub przeciągnij plik `.gpx`. Jeśli zawiera różne typy punktów, możesz wyeksportować wszystkie lub wybrać punkty śladu, punkty trasy albo punkty nawigacyjne. Sprawdź pierwsze wiersze w podglądzie i pobierz całą wybraną zawartość w pliku CSV.

## Co zawiera każdy wiersz

Każdy wiersz odpowiada jednemu punktowi GPX. Szerokość i długość geograficzna są zapisane w stopniach dziesiętnych w układzie WGS 84. Wysokość jest podana w metrach, a znacznik czasu zachowuje wartość z pliku źródłowego. Opcjonalne komórki pozostają puste, gdy w punkcie GPX nie ma wartości danego pola.

## Jak zachować kolejność punktów śladów i tras

Numery śladów i segmentów wskazują, do której części śladu należy każdy punkt. Numery tras wskazują trasę źródłową. Numery punktów odzwierciedlają pierwotną kolejność w obrębie segmentu, trasy lub listy punktów nawigacyjnych. Nazwy grup i punktów są uwzględniane, jeśli są zapisane w pliku.

## Jak używać CSV w arkuszu kalkulacyjnym lub GIS

Pobrany plik zawiera nagłówki, a wartości są oddzielone przecinkami. Otwórz go w Excelu, Arkuszach Google lub narzędziu do importu CSV i użyj szerokości oraz długości geograficznej jako kolumn współrzędnych. Wypróbuj przykład, aby zobaczyć punkty śladu, punkty trasy i punkt nawigacyjny. Konwersja odbywa się w przeglądarce.
