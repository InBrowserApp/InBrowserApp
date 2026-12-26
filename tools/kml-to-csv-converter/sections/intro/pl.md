## Jak przekonwertować współrzędne z Google Earth na CSV

Otwórz plik KML lub KMZ i sprawdź pierwsze wiersze. Każda współrzędna otrzymuje osobny wiersz. Jeśli plik zawiera kilka typów, wybierz Punkt, aby wyeksportować tylko pinezki, lub Ścieżka, aby uzyskać listę wierzchołków wzdłuż trasy. Pobierz CSV i otwórz go w Excelu lub innym arkuszu kalkulacyjnym. Do kontroli wizualnej użyj [przeglądarki KML i KMZ](../kml-viewer/).

W KML długość geograficzna występuje jako pierwsza. Na przykład `-122.4,37.8,12` daje szerokość `37.8`, długość `-122.4` i wysokość `12` metrów. Brakująca wysokość pozostaje pusta. Wartość jest kopiowana zgodnie z zapisem, bez korekty względem terenu ani trybu wysokości.

## Dlaczego oznaczenie miejsca pojawia się więcej niż raz?

Ścieżka z dziesięcioma wierzchołkami daje dziesięć wierszy. CSV zachowuje nazwę i ścieżkę folderu przy każdej współrzędnej. Kolumny `placemark`, `part` i `vertex` zaczynają się od 1, co pozwala odtworzyć pierwotną kolejność nawet przy powtarzających się nazwach. Wielokąt używa pierścienia 0 dla granicy zewnętrznej, a pierścieni 1, 2 i kolejnych dla otworów. Współrzędna zamykająca jest zachowana, jeśli występuje. Czasy śladu są łączone ze współrzędnymi według kolejności.

CSV w UTF-8 używa przecinków i stałych angielskich nazw kolumn. Tekst, który mógłby rozpocząć formułę arkusza, jest poprzedzany apostrofem. Ujemne współrzędne pozostają liczbami. Aby ponownie wyświetlić wiersze na mapie, otwórz CSV w [mapie współrzędnych](../csv-excel-coordinate-map/).

## Jakie dane są uwzględniane?

Konwersja odbywa się w przeglądarce. W przypadku KMZ konwerter odczytuje główny dokument KML, preferując `doc.kml` w katalogu głównym archiwum. Nie otwiera łączy sieciowych. Style, obrazy, opisy i atrybuty niestandardowe są pomijane. Aby zachować geometrię jako obiekty mapy, wypróbuj [konwerter KML na GeoJSON](../kml-geojson-converter/).

Główny dokument KML może mieć do 8 MiB i zawierać do 100 000 współrzędnych. Powtarzające się nazwy, ścieżki folderów i czasy są ograniczone łącznie do 8 milionów znaków. W przypadku większych map wyeksportuj poszczególne foldery z Google Earth.
