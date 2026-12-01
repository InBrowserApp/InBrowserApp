## Konwersja TopoJSON na GeoJSON

Otwórz plik `.topojson` lub `.json`. Wyeksportuj wszystkie nazwane obiekty jako jedną kolekcję obiektów GeoJSON (`FeatureCollection`) lub wybierz jeden obiekt do pobrania osobno. Konwerter odtwarza współrzędne obiektów ze wspólnych łuków i stosuje transformację zapisaną w pliku TopoJSON.

## Konwersja GeoJSON na TopoJSON

Otwórz kolekcję obiektów GeoJSON (`FeatureCollection`), pojedynczy obiekt (`Feature`) lub samą geometrię. Konwerter tworzy topologię TopoJSON z jednym nazwanym obiektem i ponownie wykorzystuje łuki wzdłuż wspólnych granic. Dokładność współrzędnych odpowiada plikowi źródłowemu, a właściwości i identyfikatory obiektów pozostają przypisane do geometrii. Ścieżki z dodatkowymi współrzędnymi, takimi jak wysokość, korzystają ze wspólnych łuków, gdy pokrywają się w całości wraz z wartościami tych współrzędnych.

## Kiedy użyć poszczególnych formatów

TopoJSON opisuje przylegające kształty za pomocą wspólnych łuków. Przydaje się na mapach regionów, które mają wspólne granice. W GeoJSON każdy obiekt ma własne współrzędne, z których korzystają edytory map, narzędzia GIS i mapy internetowe. Wypróbuj przykład, aby zobaczyć sąsiadujące dzielnice i osobny obiekt ze stacjami.

## Podgląd i pobieranie wyniku

Mapa pokazuje podgląd obiektów ze współrzędnymi geograficznymi. Pobrany plik zawiera wszystkie wybrane dane, w tym obiekty poza podglądem. Konwersja używa współrzędnych z pliku i odbywa się lokalnie w przeglądarce.
