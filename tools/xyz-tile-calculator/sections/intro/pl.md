## Znajdź kafelek XYZ na podstawie współrzędnych

Wpisz współrzędne dziesiętne w kolejności: szerokość, długość geograficzna, i wybierz poziom powiększenia. Aby sprawdzić wpis w pamięci podręcznej offline, przełącz się na kartę Kafelek XYZ i wklej ścieżkę, np. `18/232798/103246.png`. Kalkulator używa Web Mercator i nigdy nie pobiera obrazów mapy.

Na przykład punkt `35.6590699, 139.7006793` w Tokio na poziomie powiększenia 18 znajduje się w kafelku `18/232798/103246`. Ścieżka TMS dla tego samego obszaru to `18/232798/158897`. Użyj [przeglądarki MBTiles](/pl/tools/mbtiles-viewer/) lub [przeglądarki PMTiles](/pl/tools/pmtiles-viewer/), aby sprawdzić archiwum.

## Dlaczego wiersze XYZ i TMS się różnią?

Na poziomie powiększenia `z` świat ma `2^z` kolumn i tyle samo wierszy. Numery kolumn rosną na wschód. Wiersze XYZ zaczynają się na północnej krawędzi, a ich numery rosną na południe. Globalna siatka TMS w Web Mercator liczy od południa, więc `TMS y = 2^z − 1 − XYZ y`.

Quadkey koduje ścieżkę przez cztery ćwiartki na każdym poziomie. Jego długość jest równa poziomowi powiększenia. Zachowaj zera wiodące. Na poziomie zerowym jedyny kafelek to `0/0/0`, a quadkey jest pusty.

## Jak odczytać granice

Środek to punkt środkowy w przestrzeni odwzorowania przeliczony na szerokość i długość geograficzną. Prostokąt ograniczający podaje stopnie WGS84 w kolejności: zachód, południe, wschód, północ. Aby uzyskać metry w układzie odwzorowanym, użyj [transformatora współrzędnych](/pl/tools/epsg-coordinate-transformer/).

Na wewnętrznej krawędzi wybierany jest kafelek po wschodniej lub południowej stronie. Długość −180° oznacza pierwszą kolumnę, a +180° ostatnią. Szerokości poza około ±85.051129° są przycinane do kwadratu Web Mercator. Zobacz [wzory kafelków OpenStreetMap](https://wiki.openstreetmap.org/wiki/Slippy_map_tilenames).
