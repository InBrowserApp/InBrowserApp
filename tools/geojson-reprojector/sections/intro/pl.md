## Jak zmienić układ współrzędnych plików GeoJSON

Otwórz jeden lub więcej plików .geojson lub .json. Pozostaw pole Źródłowy układ współrzędnych puste, aby użyć układu odniesienia zadeklarowanego w każdym pliku. Dla plików bez deklaracji używany jest WGS 84. Jeśli znasz układ źródłowy, wpisz go, aby zastosować go do całego zestawu. Wpisz docelowy układ współrzędnych, wybierz Przelicz współrzędne i pobierz wybrany wynik lub archiwum ZIP.

## Jakich układów współrzędnych można użyć?

Wybierz popularny kod EPSG, na przykład EPSG:4326 (WGS 84), EPSG:3857 (Web Mercator) lub kod strefy UTM w układzie WGS 84. Możesz też wpisać obsługiwany ciąg PROJ lub definicję WKT. Narzędzie przelicza dwie pierwsze wartości każdej współrzędnej, zachowując ewentualną wysokość i wartość miary. W układach geograficznych podaj najpierw długość, a potem szerokość geograficzną. W układach odwzorowanych podaj najpierw współrzędną wschodnią, a potem północną.

## Kiedy wybrać WGS 84 dla plików wynikowych

Użyj EPSG:4326, aby uzyskać GeoJSON zgodny z RFC 7946 ze współrzędnymi długości i szerokości geograficznej. Dla innych układów docelowych powstaje GeoJSON z przeliczonymi współrzędnymi i deklaracją układu dla zgodnego oprogramowania GIS. Pliki i wszystkie operacje, od przeliczenia współrzędnych po utworzenie ZIP-a, pozostają w przeglądarce.
