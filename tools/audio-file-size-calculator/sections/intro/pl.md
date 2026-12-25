## Ile miejsca zajmuje godzina dźwięku?

Godzina stereofonicznego PCM przy 48 kHz i 24 bitach zajmuje **1036,8 MB** danych audio. Przy łącznym bitrate 128 kbps godzina MP3 zajmuje około **57,6 MB**. Aby zaplanować sesję, wybierz **Czas nagrywania** i podaj wolne miejsce na rejestratorze lub karcie pamięci.

## Jak obliczyć rozmiar pliku WAV?

Dla nieskompresowanego PCM pomnóż liczbę próbek na sekundę przez liczbę zapisanych bitów na próbkę i liczbę kanałów. Pomnóż wynik przez czas w sekundach i podziel przez osiem, aby zamienić bity na bajty.

`48000 × 24 × 2 × 3600 ÷ 8 = 1036800000` bajtów

Policz każdy nagrywany kanał. Cztery mikrofony mono i osobny miks stereo dają sześć kanałów. Jeśli rejestrator zapisuje 24 bity znaczące w 32-bitowym kontenerze, wybierz 32. Jeśli masz przykładowy plik, sprawdź kodowanie w [przeglądarce informacji o mediach](/pl/tools/media-info-viewer/).

## Jak długo mogę nagrywać?

Podziel liczbę dostępnych bajtów przez liczbę bajtów na sekundę. Jeden dziesiętny GB to 1000 MB, a jeden GiB to 1024 MiB. Jeden MiB zawiera 1048576 bajtów. Przy 128 kbps na 1 GB zmieści się około **17 godzin i 21 minut** bez dodatkowych danych. Sprawdź ograniczenia rejestratora dotyczące rozmiaru pliku i sesji oraz zostaw miejsce na metadane.

Dla MP3, AAC lub Opus użyj łącznego bitrate’u wszystkich kanałów. Przy zmiennym bitrate średnia zależy od dźwięku. Rozmiar FLAC również zależy od zawartości. Do oszacowania rozmiaru użyj średniej z podobnego nagrania.
