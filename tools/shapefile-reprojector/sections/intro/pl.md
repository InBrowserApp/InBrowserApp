## Jak zmienić układ współrzędnych plików Shapefile

Otwórz jedno lub więcej archiwów ZIP zawierających zestawy Shapefile lub wybierz razem pliki .shp, .dbf, .shx i .prj. Pliki towarzyszące muszą mieć tę samą nazwę bez rozszerzenia. Pozostaw pole Źródłowy układ współrzędnych puste, aby użyć pliku .prj każdego zestawu. Jeśli pliku .prj brakuje lub jest nieprawidłowy, wpisz układ źródłowy samodzielnie. Wybierz układ docelowy i użyj przycisku Przelicz współrzędne zestawów.

## Co zmienia się w plikach wynikowych

Reprojekcja zmienia współrzędne X i Y, aktualizuje indeks geometrii i zapisuje układ docelowy w nowym pliku .prj. Narzędzie zachowuje atrybuty z pliku .dbf, kodowanie z pliku .cpg oraz wartości Z i M. Możesz użyć obsługiwanego kodu EPSG, ciągu PROJ lub definicji WKT poziomego układu współrzędnych.

## Jak użyć pobranego archiwum ZIP

Pobierz ZIP z jednym zestawem danych albo z całej partii. Rozpakuj archiwum i otwórz plik .shp wraz z plikami towarzyszącymi w swoim systemie GIS. Prawidłowo przeliczone pliki pozostaną dostępne, gdy inny zestaw wymaga innego układu źródłowego. Przeliczanie współrzędnych i tworzenie ZIP-a odbywają się w przeglądarce.
