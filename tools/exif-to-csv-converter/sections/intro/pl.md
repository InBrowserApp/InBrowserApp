## Eksport metadanych zdjęć do arkusza

Wybierz kilka oryginalnych zdjęć lub upuść je razem. Sprawdź tabelę, zdecyduj, czy uwzględnić współrzędne GPS, i pobierz CSV w UTF-8. Każdy plik otrzymuje osobny wiersz w kolejności wyboru, nawet przy tych samych nazwach. W Excelu lub innym arkuszu filtruj według modelu aparatu albo sortuj według daty zdjęcia, by uporządkować sesję.

## Odczyt ustawień aparatu w CSV

Data zdjęcia pochodzi ze znacznika EXIF `DateTimeOriginal`. Czas aparatu `2025:04:12 16:30:00` jest zapisywany jako `2025-04-12 16:30:00` bez zmiany strefy czasowej. Data modyfikacji pliku nigdy go nie zastępuje.

Czas naświetlania podawany jest w sekundach, więc 1/250 s staje się `0.004`. Zdjęcie przy f/2.8 obiektywem 50 mm ma liczbę przysłony `2.8` i ogniskową `50`. Producent, model, obiektyw, ISO oraz rozmiar pliku w bajtach mają osobne kolumny.

## Dlaczego niektóre komórki są puste?

Czytelny obraz może nie zawierać części lub wszystkich wybranych znaczników. Zrzuty ekranu i komunikatory często pomijają dane EXIF. Nieczytelny plik może być uszkodzony lub mieć nieobsługiwany format. Oba pozostają w CSV, aby umożliwić porównanie listy z oryginałami. Użyj [przeglądarki EXIF](../exif-viewer/), aby dokładnie sprawdzić jeden plik.

Współrzędne są domyślnie wyłączone. Włącz je tylko, jeśli chcesz udostępnić zapisane lokalizacje. CSV używa stopni dziesiętnych i wartości ujemnych dla południa i zachodu. Przed udostępnieniem sprawdź też nazwy plików i czas zdjęć. Aby usunąć metadane z samych zdjęć, użyj [narzędzia do czyszczenia metadanych obrazów](../image-metadata-cleaner/).
