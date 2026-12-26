## Jak przyciąć napisy do fragmentu filmu

Po wycięciu krótkiego fragmentu dłuższego nagrania oryginalny plik napisów nadal używa osi czasu całego nagrania. Wybierz plik SRT lub WebVTT i wpisz te same czasy początku i końca, których użyto w edytorze wideo. Podaj pozycję końca na oryginalnej osi czasu, a nie długość fragmentu. Pozostaw koniec pusty, aby zachować wszystko po początku.

Sprawdź nowe znaczniki czasu i pobierz plik. W przypadku odtwarzaczy wyszukujących napisy według nazwy umieść film i napisy w tym samym folderze pod zgodnymi nazwami, np. `demo.mp4` i `demo.srt`.

## Co dzieje się w punktach cięcia?

Dla fragmentu od **01:30 do 02:00** napis z 01:32–01:35 pojawi się w czasie 00:02–00:05. Dwie początkowe sekundy bez napisów zostają zachowane. Czas można też podać w sekundach z maksymalnie trzema miejscami po kropce: 90.5 i 01:30.500 oznaczają tę samą chwilę.

Napis od 01:29 do 01:31 zostaje zachowany od 00:00 do 00:01. Napisy kończące się dokładnie o 01:30 lub zaczynające się dokładnie o 02:00 są pomijane. Narzędzie zachowuje cały tekst napisu przekraczającego punkt cięcia. Porównaj słowa z dźwiękiem.

## Formaty plików i czas

Pobrany plik używa kodowania UTF-8 i oryginalnego formatu napisów. Wpisy SRT są numerowane od nowa od 1. Samodzielne pliki WebVTT zachowują identyfikatory i położenie napisów. Segmenty strumieniowe z X-TIMESTAMP-MAP wymagają najpierw samodzielnej osi czasu.

Aby przyciąć sam film, użyj narzędzia [Przycinanie wideo](/pl/tools/video-trimmer/). Jeśli napisy stopniowo tracą synchronizację podczas odtwarzania, użyj narzędzia [Synchronizacja czasu napisów](/pl/tools/subtitle-drift-fixer/), aby skorygować przesunięcie.
