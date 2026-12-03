## Porównaj ruch sieciowy przed wdrożeniem i po nim

Porównaj dwa pliki HTTP Archive (HAR), aby sprawdzić, co się zmieniło podczas ładowania tej samej strony lub wykonywania tej samej czynności. Znajdź dodatkowe żądania po wdrożeniu, wykryj wolniejsze wywołanie API albo sprawdź, czy nowy zasób zwiększył ilość danych przesyłanych przez sieć. Oba zapisy są odczytywane w przeglądarce.

## Zapisz dwa pliki HAR

1. Otwórz narzędzia deweloperskie przeglądarki i przejdź do panelu **Sieć**. Wyczyść listę żądań i odśwież stronę lub powtórz czynność, którą chcesz zmierzyć.
2. Wyeksportuj dziennik sieciowy jako plik HAR. W Chrome wybierz **Export HAR (sanitized)**, aby wyeksportować oczyszczony plik HAR.
3. Po zmianie powtórz zapis z tymi samymi ustawieniami pamięci podręcznej i ograniczania przepustowości. Wczytaj pierwszy zapis w polu **Przed**, a drugi w polu **Po**.

## Jak odczytać porównanie

Żądania są dopasowywane według metody HTTP i pełnego adresu URL, w tym parametrów zapytania. Jeśli żądanie występuje kilka razy, pierwsze wystąpienie z jednego zapisu jest parowane z pierwszym wystąpieniem z drugiego zapisu, drugie z drugim itd. Zmiana nazwy pliku zasobu lub parametrów zapytania pojawi się jako dodanie jednego żądania i usunięcie drugiego.

Każdy wiersz podaje czas trwania żądania, rozmiar przesłanej odpowiedzi i status HTTP przed zmianą i po niej. Wzrost ze 120 ms do 340 ms jest widoczny jako +220 ms. Wybierz sortowanie **Największy wzrost czasu**, aby najpierw zobaczyć, które żądania zwolniły najbardziej, albo **Największy wzrost transferu**, aby znaleźć odpowiedzi, których rozmiar wzrósł najbardziej. Narzędzie używa zapisanego rozmiaru transferu, jeśli jest dostępny. W przeciwnym razie sumuje zapisane rozmiary nagłówków i treści odpowiedzi. Kreska oznacza brak wartości lub brak żądania w danym zapisie.

Poszczególne żądania mogą odbywać się równolegle. Porównuj zapisy tej samej czynności i wykonaj pomiar ponownie, jeśli różnicę może wyjaśniać pamięć podręczna, stan sieci lub ruch w tle.
