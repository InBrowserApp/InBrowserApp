## Konwersja GeoPackage na GeoJSON

Otwórz plik `.gpkg` i wybierz warstwę wektorową lub tabelę atrybutów. Narzędzie pokazuje obiekty przestrzenne na mapie i zapisuje wybrane dane jako kolekcję obiektów GeoJSON (`FeatureCollection`). Przelicza współrzędne obsługiwanych warstw na długość i szerokość geograficzną w WGS 84. Wiersze tabel atrybutów są eksportowane jako obiekty z geometrią `null`.

## Konwersja GeoJSON na GeoPackage

Otwórz plik `.geojson` lub `.json` w układzie WGS 84. Możesz użyć kolekcji obiektów (`FeatureCollection`), pojedynczego obiektu (`Feature`) lub samej geometrii. Narzędzie tworzy GeoPackage z jedną warstwą wektorową, którą można otworzyć w aplikacji GIS. Plik zawiera geometrie, właściwości i definicję układu współrzędnych WGS 84.

## Jak zapisywane są współrzędne i właściwości

Konwersja zachowuje wysokość, jeśli geometria ma współrzędną Z. W pliku GeoJSON współrzędne zawierają długość i szerokość geograficzną oraz opcjonalnie wysokość. Obiekty i tablice we właściwościach GeoJSON są zapisywane w GeoPackage jako tekst JSON. Jeśli pole GeoPackage zawiera dane binarne, w GeoJSON zostaną one zapisane jako tekst Base64. Nazwy właściwości, które są zastrzeżone lub powodują konflikty, są dostosowywane do kolumn GeoPackage. Oryginalne identyfikatory obiektów GeoJSON są zapisywane w osobnej kolumnie. Podgląd dużej warstwy może obejmować tylko część obiektów. Pobrany plik zawiera całą wybraną warstwę.

## Konwersja bez wysyłania plików

Oba kierunki konwersji działają w przeglądarce. Wypróbuj przykład, aby przejrzeć GeoPackage z kilkoma warstwami, lub otwórz własny plik i pobierz wynik.
