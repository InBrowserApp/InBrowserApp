## Uporządkuj zdjęcia według daty wykonania

Wybierz zdjęcia JPEG, HEIC, PNG lub TIFF z jednego albo kilku aparatów. Wybierz format daty, sprawdź proponowane nazwy plików i pobierz ZIP. Rozpakuj go do nowego folderu i posortuj pliki według nazwy, aby zobaczyć zdjęcia w kolejności wykonania. Oryginalne pliki pozostaną na miejscu.

Na przykład zdjęcie `IMG_4081.JPG` wykonane 5 marca 2024 o 14:07:09 otrzyma nazwę `2024-03-05_14-07-09.JPG`. Zachowaj oryginalną nazwę, aby otrzymać `2024-03-05_14-07-09_IMG_4081.JPG`. Jeśli kilka zdjęć miałoby tę samą nazwę, narzędzie doda `_002`, `_003` i kolejne numery w kolejności wyboru. Długie nazwy mogą zostać skrócone, a niebezpieczne znaki zastąpione, aby umożliwić rozpakowanie.

## Dlaczego niektóre zdjęcia są pomijane

Narzędzie odczytuje znacznik EXIF `DateTimeOriginal` zapisany przez aparat, bez przeliczania stref czasowych. Przed połączeniem kolekcji sprawdź, czy zegary aparatów są zgodne. Data modyfikacji pliku może się zmienić podczas kopiowania lub edycji, dlatego nie jest używana jako zamiennik.

Zrzuty ekranu, edytowane obrazy i zdjęcia z komunikatorów często nie mają pełnego czasu wykonania. Sprawdź plik w [przeglądarce EXIF](/pl/tools/exif-viewer/) lub użyj [narzędzia do zbiorczej zmiany nazw plików](/pl/tools/batch-file-renamer/), aby ponumerować pliki bez dat.

ZIP zawiera oryginalną zawartość plików, w tym dane o lokalizacji. Jeśli chcesz je usunąć przed udostępnieniem, użyj [narzędzia do usuwania metadanych obrazów](/pl/tools/image-metadata-cleaner/) na kopiach ze zmienionymi nazwami.
