## Jak przekonwertować Shapefile na GeoJSON

Otwórz archiwum Shapefile ZIP albo wybierz razem pliki tego samego zestawu. Plik `.shp` przechowuje geometrię, a `.dbf` atrybuty. Dołącz plik `.prj`, aby konwerter mógł przeliczyć współrzędne do układu WGS 84. Jeśli zestaw zawiera też plik `.cpg` określający kodowanie tekstu atrybutów, dołącz go. Jeśli brakuje pliku odwzorowania, współrzędne mieszczące się w zakresie długości i szerokości geograficznej są interpretowane jako WGS 84. Jeśli zestaw zawiera kilka warstw, wybierz właściwą, sprawdź jej podgląd i pobierz GeoJSON.

## Jak przekonwertować GeoJSON na Shapefile ZIP

Otwórz plik GeoJSON ze współrzędnymi w układzie WGS 84, zapisanymi jako długość geograficzna, a następnie szerokość. Pobierz i rozpakuj archiwum ZIP do jednego folderu, a potem otwórz plik `.shp` w programie GIS. Każda warstwa zawiera plik geometrii, indeks, tabelę atrybutów DBF, plik odwzorowania WGS 84 i plik kodowania UTF-8. Jeśli dane wejściowe zawierają różne typy geometrii, punkty, linie i poligony zostaną zapisane w osobnych warstwach. Obiekty GeoJSON bez geometrii są pomijane.

## Co się zmienia podczas konwersji?

Każda warstwa Shapefile zawiera jeden typ geometrii, a format DBF ogranicza nazwy pól do 10 bajtów. Dłuższe nazwy mogą zostać skrócone, a złożone wartości atrybutów GeoJSON mogą zmienić postać lub zostać pominięte. Eksport Shapefile zapisuje geometrię dwuwymiarową. Zachowaj plik źródłowy, jeśli potrzebujesz oryginalnych nazw pól, wartości zagnieżdżonych lub danych wysokościowych. Cała konwersja odbywa się w przeglądarce.
