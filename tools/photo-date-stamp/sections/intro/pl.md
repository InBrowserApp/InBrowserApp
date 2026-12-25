## Jak dodać datę do zdjęć

Wybierz jedno lub więcej nieruchomych zdjęć JPEG, PNG lub WebP. Podgląd używa pierwotnej daty wykonania każdego zdjęcia, jeśli jest dostępna. Wybierz róg, rozmiar i kolor tekstu oraz zdecyduj, czy uwzględnić godzinę. Przełączaj zdjęcia i sprawdź, czy twarze i ważne szczegóły pozostają widoczne.

Pobierz wybrane zdjęcie lub całą partię jako ZIP. Jeśli podróż trwa trzy dni, możesz zachować datę z aparatu dla każdego zdjęcia i zastosować ten sam styl. Dla skanów z jednego wydarzenia wpisz jedną datę dla całej partii.

## Skąd pochodzi data?

Narzędzie odczytuje pole EXIF `DateTimeOriginal`. Wartość aparatu `2024:06:15 18:30:12` może pojawić się jako **2024-06-15 18:30**. Godzina pozostaje zgodna z zegarem aparatu, nawet jeśli przeglądarka jest w innej strefie. Jeśli zegar aparatu był błędny, popraw datę lub godzinę przed eksportem.

Komunikatory i zrzuty ekranu często pomijają datę wykonania. Data modyfikacji pliku może oznaczać jedynie dzień kopiowania, dlatego brakujące daty pozostają puste. Użyj [przeglądarki EXIF](/pl/tools/exif-viewer/), aby sprawdzić oryginalne metadane.

## Co zmienia się w pobranej kopii?

Data staje się częścią pikseli obrazu. Oryginał pozostaje bez zmian. Kopia zachowuje wyświetlane wymiary i orientację. Zdjęcia JPEG są ponownie kodowane jako JPEG, co może nieco obniżyć jakość. Pliki PNG i WebP dają kopie PNG z zachowaną przezroczystością. Oryginalne metadane nie są kopiowane. Aby dodać nazwę, informację o prawach autorskich lub logo, użyj [narzędzia do znaków wodnych](/pl/tools/image-watermark/).
