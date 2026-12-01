## Jak otworzyć plik GeoTIFF

Wybierz plik .tif lub .tiff albo przeciągnij go do przeglądarki GeoTIFF. Jeśli chcesz zobaczyć, jak działa narzędzie, wybierz **Wypróbuj przykład**. Przykładowy plik zawiera niewielki, wygenerowany raster wysokościowy. Podgląd i szczegóły rastra są przetwarzane na Twoim urządzeniu. Plik nie jest nigdzie przesyłany.

## Wyświetlanie rastra i pojedynczych pasm

W polu **Widok** wybierz obraz kolorowy, jeśli jest dostępny, lub jedno z pasm. Dla pojedynczego pasma przeglądarka rozciąga zakres wartości na całą skalę szarości, aby uwidocznić szczegóły. W podglądzie pojedynczego pasma piksele o wartości NoData określonej w pliku są przezroczyste. Duże rastry są wyświetlane z mniejszą liczbą pikseli. Przybliż podgląd, aby obejrzeć szczegóły. Wybierz **Pokaż cały raster**, aby wrócić do pełnego obrazu.

## Eksport GeoTIFF do PNG

Wybierz obraz kolorowy lub pasmo, które chcesz udostępnić, a następnie wybierz **Pobierz PNG**. Plik obejmuje cały podgląd niezależnie od powiększenia i zachowuje przezroczyste obszary. Wymiary obok przycisku pobierania to wymiary pliku PNG. Podgląd dużego rastra ma maksymalnie 1400 pikseli na dłuższym boku. PNG zawiera wyświetlane piksele. Źródłowe wartości rastra, układ odniesienia współrzędnych i georeferencja pozostają w pliku GeoTIFF.

## Jak odczytać metadane GeoTIFF

GeoTIFF przechowuje raster i informacje o położeniu pikseli na Ziemi. Wymiary obrazu w pikselach i liczba pasm pomagają rozpoznać zbiór danych. Układ odniesienia współrzędnych (CRS) i zasięg są odczytywane z metadanych zapisanych w pliku. Współrzędne granic podano w oryginalnym układzie, na przykład w stopniach lub w jednostkach odwzorowania, takich jak metry. Zwykły TIFF również można otworzyć jako obraz. Jeśli brakuje metadanych przestrzennych, przy odpowiednich polach pojawi się informacja o braku danych.
