## Jak otworzyć plik PMTiles

Wybierz lub przeciągnij lokalny plik `.pmtiles`, aby wyświetlić mapę. Początkowo przeglądarka ustawi widok w pobliżu zapisanego środka lub dopasuje go do granic archiwum. Przesuwaj mapę i zmieniaj powiększenie, aby obejrzeć kafelki. Użyj przycisku **Dopasuj widok do zasięgu**, aby wrócić do obszaru z pliku, albo wypróbuj przykład, aby sprawdzić dostępne warstwy i atrybuty.

## Co widać w podglądzie

PMTiles v3 przechowuje kafelki mapy w jednym pliku. Możesz wyświetlać kafelki rastrowe PNG, JPEG, WebP i AVIF oraz przeglądać kafelki wektorowe w formacie Mapbox Vector Tiles (MVT) lub MapLibre Vector Tiles (MLT). Podgląd stosuje prosty styl dla danych wektorowych. Włączaj i wyłączaj warstwy, aby odizolować interesujące Cię obiekty. Wybierz obiekt, aby sprawdzić jego atrybuty.

## Sprawdzanie archiwum przed publikacją

Sprawdź zapisany zasięg, format kafelków i zakres powiększenia, aby potwierdzić obszar i poziomy szczegółowości. Zakres powiększenia dotyczy całego archiwum. Niektóre obszary mogą być puste lub mieć mniej poziomów, jeśli podczas eksportu pominięto ich kafelki. Archiwum może zawierać dane nieskompresowane lub skompresowane przez gzip.

## Odczyt kafelków na żądanie

Przeglądarka odczytuje indeks PMTiles i wczytuje z wybranego pliku potrzebne kafelki w miarę przesuwania mapy. Nie musi wczytywać całego archiwum do pamięci. Plik pozostaje w przeglądarce, a podgląd używa jego kafelków bez pobierania osobnego podkładu mapowego.
