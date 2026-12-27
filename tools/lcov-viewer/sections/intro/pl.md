## Jak czytać raport lcov.info

Otwórz plik tekstowy LCOV z lokalnego uruchomienia testów lub artefaktu CI. Na przykład projekt JavaScript używający Istanbul może zapisać go w `coverage/lcov.info`. Przeglądarka odczytuje go w przeglądarce bez pobierania plików źródłowych. Wyszukaj ścieżkę lub pokaż tylko pliki z niepokrytymi liniami. Skopiuj numery linii do komentarza przeglądu i otwórz odpowiednią wersję w edytorze.

## Kiedy linia jest pokryta?

Rekord `SF:` rozpoczyna plik źródłowy. W `DA:5,0` pierwsza liczba to numer linii, druga to liczba wykonań. Linia 5 nie została wykonana. Dodatnia liczba pokrywa linię raz, nawet jeśli test wykonał ją tysiące razy. Zakres `5-6, 9` oznacza pominięte linie 5, 6 i 9.

Przykład pokrywa 3 z 6, 3 z 4 i 2 z 2 linii w trzech plikach. Ogólne pokrycie to 8 ÷ 12 ≈ 66,67%. Każda zgłoszona linia ma tę samą wagę. Średnia trzech procentów plików dałaby 75% i zawyżyła pokrycie.

## Dlaczego wynik może różnić się od CI?

Liczą się tylko linie w rekordach `DA:`. Pliki bez nich są pomijane. Powtórzone wpisy tej samej ścieżki i linii liczą się raz; wykonanie w dowolnym teście oznacza pokrycie. Różne zapisy ścieżki pozostają osobne. Użyj jednej wersji źródła. Niezgodność wersji lub sumy kontrolnej zatrzymuje obliczenie.

Widok nie obejmuje pokrycia funkcji ani gałęzi. Wykonanie linii nie dowodzi przetestowania wszystkich warunków ani powodzenia testów. Aby sprawdzić niepowodzenia i pominięte testy, otwórz wyniki w [przeglądarce JUnit XML](/pl/tools/junit-xml-viewer/).
