## Eksport pomiarów treningu z pliku FIT

Otwórz aktywność lub trasę `.fit` z zegarka Garmin, licznika rowerowego albo aplikacji treningowej. Sprawdź podgląd i pobierz CSV w UTF-8 do Excela lub innego arkusza. Przetwarzanie odbywa się w przeglądarce. Współrzędne GPS są domyślnie wyłączone. Nawet bez nich znaczniki czasu i pomiary czujników mogą być danymi osobowymi.

## Jak czytać CSV

Każdy rekord FIT staje się jednym wierszem w pierwotnej kolejności. Odstępy zapisu mogą się różnić. Znaczniki UTC pozwalają przedstawić trening w czasie. Względne znaczniki czasu nie stają się datami kalendarzowymi. Jeśli plik zawiera kilka połączonych plików FIT, numer pliku identyfikuje każdą część.

Kolumny pojawiają się tylko przy dostępnych danych. Puste komórki oznaczają brak pomiaru. Na przykład trening na rowerze stacjonarnym może zawierać `power_w` i `heart_rate_bpm` bez śladu GPS. Moc 0 W pozostaje zerem. Prędkość jest w metrach na sekundę, a dystans i wysokość w metrach. Rozszerzone pola prędkości i wysokości mają pierwszeństwo przed standardowymi.

## Czego eksport nie zawiera

CSV używa stałych angielskich nazw kolumn i kropek dziesiętnych. Obejmuje typowe pola rekordów, pomijając podsumowania okrążeń, zdarzenia i niestandardowe pola deweloperskie. Kadencja jest podana w zarejestrowanych cyklach na minutę i może różnić się od kroków na minutę w aplikacji biegowej. Otwórz [przeglądarkę FIT](../fit-viewer/), aby sprawdzić trasę lub pobrać GPX. Dla śladu GPX użyj [GPX na CSV](../gpx-to-csv-converter/).
