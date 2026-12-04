## Eksportowanie Chrome NetLog

Otwórz `chrome://net-export` w Chrome, wybierz **Start Logging to Disk** i odtwórz problem z siecią. Zatrzymaj rejestrowanie, aby ukończyć plik JSON. Otwórz go tutaj lub wypróbuj przykład z błędem DNS, odrzuconym połączeniem i błędem HTTP. Przeglądarka dziennika odczytuje eksport w Twojej przeglądarce.

## Znajdowanie błędów DNS, połączeń i żądań

Chrome przypisuje powiązane zdarzenia do tego samego źródła. Filtruj **Źródła** według kategorii **Żądania**, **DNS** lub **Połączenia** i wyszukuj adres URL, host lub nazwę błędu. Włącz **Tylko błędy**, aby znaleźć źródła z błędami sieciowymi Chrome lub odpowiedziami HTTP o kodzie 4xx lub 5xx. Nazwy błędów Chrome pochodzą z eksportu, jeśli są dostępne.

## Śledzenie zdarzeń źródła

Otwórz źródło, aby przejrzeć zdarzenia w kolejności ich zarejestrowania. Czas jest podawany w milisekundach od początku dziennika. Rozwiń **Parametry**, aby sprawdzić zapisane pola, lub przejdź do powiązanego źródła, jeśli Chrome zapisał takie powiązanie. Przeglądarka dziennika obsługuje kompletne eksporty NetLog w formacie JSON o rozmiarze do 100 MiB. Domyślny tryb rejestrowania Chrome wystarcza do większości kontroli DNS i połączeń.
