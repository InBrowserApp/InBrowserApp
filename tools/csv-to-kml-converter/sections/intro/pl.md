## Zamień wiersze arkusza na znaczniki Google Earth

Otwórz plik CSV lub TSV w UTF-8 albo wklej komórki z Excela lub Arkuszy Google. Sprawdź separator, nagłówki kolumn i wybrane pola. Każdy niepusty wiersz danych staje się znacznikiem. Eksportowane są tylko wybrane kolumny. Przetwarzanie odbywa się w przeglądarce.

Użyj stopni dziesiętnych WGS 84. Południe i zachód są ujemne. Bez nagłówków wpisz najpierw szerokość, a potem długość geograficzną. Przy przecinkach dziesiętnych oddziel kolumny tabulatorami lub średnikami. Na przykład wiersz `48.8583,2.2945` staje się `2.2945,48.8583` w KML, ponieważ długość jest w pliku pierwsza.

## Nazwy, opisy i ścieżki

Wybierz kolumnę nazwy dla etykiety każdego punktu oraz kolumnę opisu dla zwykłego tekstu w dymku informacyjnym. Wysokość jest opcjonalna i podawana w metrach nad poziomem morza. Pusta wysokość umieszcza punkt na ziemi.

Wybierz opcję ścieżki, aby połączyć co najmniej dwa punkty w kolejności wierszy. Linia biegnie po ziemi i ignoruje wysokości punktów. Nie prowadzi po drogach. Przed pobraniem popraw pierwszy zgłoszony błąd. Podgląd pokazuje do pięciu punktów, a pobrany plik zawiera wszystkie.

Otwórz zapisany plik w Google Earth lub [przeglądarce KML](../kml-viewer/). Do odwrotnej konwersji użyj [KML na CSV](../kml-to-csv-converter/). Dla urządzenia GPS wypróbuj [CSV na GPX](../csv-to-gpx-converter/).
