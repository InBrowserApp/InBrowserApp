## Jak obliczyć pole i obwód ze współrzędnych

Otwórz plik GeoJSON, wklej GeoJSON albo wprowadź po jednej parze szerokości i długości geograficznej na wiersz w stopniach dziesiętnych. W liście tekstowej podaj najpierw szerokość, na przykład `51.503, -0.127`. W GeoJSON najpierw podaje się długość, a potem szerokość geograficzną. Wybierz **Oblicz**, aby zobaczyć oba wyniki. Lista współrzędnych domyka się automatycznie przez połączenie ostatniego punktu z pierwszym.

## Jak uwzględniane są otwory i wiele wielokątów

Boki biegną po najkrótszych liniach geodezyjnych na elipsoidzie WGS 84. Wysokość nie wpływa na wynik. Użyj pierścieni bez samoprzecięć i umieść otwory wewnątrz pierścienia zewnętrznego. Pole wielokąta to pole mniejszego z dwóch obszarów ograniczonych pierścieniem zewnętrznym, pomniejszone o pola otworów. Obwód obejmuje granicę zewnętrzną oraz krawędzie otworów. Dla wielu wielokątów narzędzie sumuje wyniki. Obszar nakładania jest liczony dla każdego wielokąta, który go zawiera.

## Podgląd wielokąta i wybór jednostek

Mapa łączy podane wierzchołki, aby pokazać przybliżony kształt, także dla konturów przecinających południk 180°. Do obliczeń służą współrzędne źródłowe. Pole możesz wyświetlić w metrach kwadratowych, kilometrach kwadratowych, hektarach lub akrach, a obwód w metrach, kilometrach, stopach lub milach. Pliki i współrzędne pozostają w przeglądarce.
