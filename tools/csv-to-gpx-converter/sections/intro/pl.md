## Jak przekonwertować współrzędne z arkusza na GPX

Otwórz plik CSV lub TSV w kodowaniu UTF-8 albo skopiuj i wklej komórki z Excela lub Arkuszy Google. Sprawdź separator, opcję nagłówka i wybrane kolumny. Każdy niepusty rekord stanie się jednym punktem, z zachowaniem kolejności. Podgląd pokazuje do pięciu punktów. Pobierz pełny plik GPX 1.1, aby zaimportować go do zgodnego urządzenia GPS lub aplikacji mapowej.

Przykładowo użyj nagłówka `name,lat,lon,ele`, a po nim wiersza `Start,48.8583,2.2945,35`. Powstanie punkt Start o współrzędnych 48.8583° szerokości północnej i 2.2945° długości wschodniej oraz wysokości 35 metrów.

## Punkty nawigacyjne, trasa czy ślad?

- **Punkty nawigacyjne** to niezależne miejsca, na przykład kempingi lub punkty pomiarowe.
- **Trasa** przekazuje aplikacji nawigacyjnej uporządkowaną listę przystanków. Aplikacja wybiera drogę między nimi.
- **Ślad** zawiera jeden segment kolejnych pozycji. Użyj go dla zarejestrowanej drogi. Konwerter nie dodaje dróg ani punktów pośrednich.

## Jaki format współrzędnych jest obsługiwany?

Użyj stopni dziesiętnych WGS 84. Szerokość południowa i długość zachodnia są ujemne. Jeśli używasz przecinka dziesiętnego, oddzielaj kolumny tabulatorami lub średnikami. Opcjonalna kolumna czasu przyjmuje wartości takie jak `2026-05-01T09:30:00Z`, gdzie Z oznacza UTC. Jeśli znasz lokalną strefę czasową, podaj przesunięcie. Puste komórki wysokości, nazwy i czasu są pomijane.

Przed eksportem sprawdź pierwszy zgłoszony błąd. Nagłówek jest liczony jako wiersz 1. Aby sprawdzić zapisany plik, otwórz go w [przeglądarce GPX](/pl/tools/gpx-viewer/). Aby odzyskać tabelę z istniejącego zapisu, użyj [konwertera GPX na CSV](/pl/tools/gpx-to-csv-converter/).
