## Jak nanieść współrzędne z CSV i Excela na mapę

Otwórz plik CSV, XLSX lub XLS. Umieść nazwy kolumn w pierwszym niepustym wierszu, a szerokość i długość geograficzną w osobnych kolumnach. Jeśli skoroszyt zawiera kilka arkuszy, wybierz właściwy. Narzędzie rozpoznaje m.in. nagłówki `latitude` i `longitude`. Przy innych nagłówkach wskaż kolumny ręcznie. Możesz też wybrać kolumnę etykiet, aby zobaczyć nazwę obok punktu, gdy go wybierzesz. Jeśli plik CSV się nie otwiera, zapisz go w edytorze arkuszy jako CSV UTF-8 i spróbuj ponownie.

## Jakie współrzędne można nanieść na mapę?

Użyj szerokości i długości geograficznej w układzie WGS 84, zapisanych w stopniach dziesiętnych. Przykładowo Nowy Jork ma szerokość `40.7128` i długość `-74.0060`. Szerokość mieści się w zakresie od −90 do 90, a długość od −180 do 180. Jeśli tabela zawiera X i Y, przypisz X do długości, a Y do szerokości geograficznej. Wiersze z brakującymi lub nieprawidłowymi współrzędnymi są liczone jako „Pominięte wiersze”. Narzędzie odczytuje gotowe współrzędne, więc adresy oraz współrzędne wschodnie i północne w układzie odwzorowanym trzeba wcześniej przeliczyć na szerokość i długość geograficzną.

## Co zawiera plik GeoJSON?

Pobierz widoczne na mapie punkty jako kolekcję obiektów GeoJSON FeatureCollection. Najpierw zapisywana jest długość geograficzna, a następnie szerokość. Wartości z wiersza źródłowego zostają zapisane jako właściwości punktu. Plik możesz otworzyć w programie GIS lub innej przeglądarce GeoJSON. Mapa i przetwarzanie pliku działają w przeglądarce.
