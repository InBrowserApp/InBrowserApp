## Przycinanie GeoTIFF według współrzędnych granic

Otwórz plik GeoTIFF (`.tif` lub `.tiff`) i narysuj prostokąt, przeciągając na podglądzie rastra. Jeśli znasz współrzędne potrzebnego obszaru, możesz wpisać granice zachodnią, południową, wschodnią i północną. Sprawdź granice wyniku i wymiary w pikselach, a potem pobierz przycięty GeoTIFF. Możesz wypróbować oba sposoby na małym przykładowym rastrze wysokościowym.

## Wprowadzanie współrzędnych w układzie rastra

Użyj układu odniesienia współrzędnych podanego nad polami granic. W układzie geograficznym takim jak EPSG:4326 wartość X oznacza długość geograficzną, a Y szerokość geograficzną. Obie wartości podaje się w stopniach. W przypadku rastra w odwzorowaniu UTM X i Y to współrzędne wschodnia i północna wyrażone w metrach. Narzędzie ogranicza podany obszar do zasięgu rastra i uwzględnia całe piksele, które nachodzą na prostokąt. Granice wyniku wskazują rzeczywiste krawędzie tych pikseli.

## Zachowanie oryginalnych danych rastra

Przycięty plik zachowuje oryginalny układ współrzędnych, rozdzielczość, pasma i wartość NoData. Plik jest kompresowany bezstratnie i można go otworzyć w QGIS lub innym programie GIS. Narzędzie obsługuje pliki GeoTIFF z północą u góry i zapisanym układem współrzędnych. Przetwarzanie odbywa się w przeglądarce.
