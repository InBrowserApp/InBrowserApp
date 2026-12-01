## Jak edytować GeoJSON na mapie

Otwórz plik GeoJSON lub JSON i wybierz obiekt. Aby przesunąć wierzchołek, przeciągnij jego uchwyt na mapie lub wpisz długość i szerokość geograficzną. Wybierz część lub pierścień, aby edytować geometrię wieloczęściową lub otwór w poligonie. Wstaw wierzchołek między sąsiednimi wierzchołkami albo usuń go, jeśli pozostałych wystarczy, by geometria była poprawna. Zatwierdzone zmiany można cofać i ponawiać.

## Jak narysować punkt, linię lub poligon

Zacznij od pustej mapy lub dodaj obiekt do otwartego pliku. Wybierz typ geometrii i klikaj mapę, aby umieścić wierzchołki. Linia wymaga co najmniej dwóch wierzchołków, a poligon co najmniej trzech. Zakończ rysowanie, aby zapisać geometrię. Pierścień poligonu domknie się automatycznie.

## Jakie dane zachowuje eksport GeoJSON

Wybierz Pobierz GeoJSON, aby zapisać kolekcję obiektów (`FeatureCollection`). Identyfikatory i właściwości pozostają przypisane do swoich geometrii. Przesunięcie wierzchołka zachowuje dodatkowe wartości współrzędnych, takie jak wysokość. Współrzędne w układzie WGS 84 mają najpierw długość, a potem szerokość geograficzną. Otwórz wynik w systemie GIS lub aplikacji mapowej. Plik, mapa i zmiany pozostają w przeglądarce.
