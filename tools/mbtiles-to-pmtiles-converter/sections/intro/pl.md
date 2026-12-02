## Konwertowanie archiwum MBTiles na PMTiles v3

Otwórz plik `.mbtiles` i pobierz utworzone archiwum `.pmtiles`. Przed pobraniem sprawdź format i liczbę kafelków, zakres poziomów powiększenia oraz rozmiar pliku wynikowego. Aby sprawdzić działanie konwertera, wypróbuj przykładową mapę portu. Archiwum jest przetwarzane na Twoim urządzeniu.

## Zachowanie kafelków mapy

Konwerter zmienia sposób zapisu kafelków w pliku, zachowując treść mapy i jej zasięg. Obsługuje kafelki wektorowe MVT oraz kafelki rastrowe PNG, JPEG, WebP i AVIF. Zachowuje informacje o autorstwie, warstwach wektorowych i inne metadane mapy. Wybierz archiwum o rozmiarze do 128 MiB, z maksymalnie 100 000 kafelków w jednym formacie i poziomami powiększenia od 0 do 26.

## Korzystanie z pliku PMTiles w sieci

PMTiles zapisuje indeks i dane kafelków mapy w jednym pliku. Jeśli serwer obsługuje żądania zakresów bajtów HTTP, narzędzia takie jak MapLibre mogą pobierać tylko dane widocznych kafelków. Otwórz wynik w przeglądarce PMTiles, aby sprawdzić archiwum przed publikacją.
