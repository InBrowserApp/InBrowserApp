## Jak ustawić narastanie lub wyciszanie dźwięku

Wybierz nagranie i ustaw czasy przejść w sekundach. Użyj 0 dla końca, który ma pozostać bez zmian. Zastosuj przejścia, porównaj dwa odtwarzacze i pobierz WAV. Plik pozostaje na urządzeniu.

Na przykład dla 20-sekundowego nagrania głosu wpisz 0,5 dla narastania i 2 dla wyciszania. Dźwięk osiągnie pierwotny poziom po pół sekundy i zacznie cichnąć po 18 sekundach. Nagranie nadal trwa 20 sekund.

## Co dzieje się z głośnością?

Narastanie podnosi sygnał od ciszy do pierwotnego poziomu. Wyciszanie obniża go do ciszy. Linia pokazuje wzmocnienie w czasie. Każde przejście zmienia amplitudę liniowo, więc w połowie przejścia sygnał ma połowę pierwotnej amplitudy. Oba kanały stereo podążają za tą samą krzywą.

Przejścia mogą się stykać, ale nie mogą się nakładać. Aby zmieszać dwa nagrania za pomocą przenikania, użyj [przycinania i łączenia audio](../audio-trimmer-merger/).

## Formaty i jakość

Narzędzie przyjmuje pliki mono lub stereo do 5 minut i 64 MiB. Obsługa MP3, WAV, M4A, FLAC i Ogg zależy od przeglądarki. Pobierany plik to PCM WAV 48 kHz, 16 bitów i może być większy od źródła. Jeśli potrzebujesz formatu skompresowanego, użyj [konwertera audio](../audio-converter/).
