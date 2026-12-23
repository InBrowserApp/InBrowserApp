## Jak zwiększyć lub zmniejszyć głośność pliku audio

Wybierz nagranie lub wypróbuj przykład. Przesuń suwak albo wybierz wzmocnienie w decybelach i zastosuj zmianę. Przed pobraniem porównaj wersje przy tej samej głośności odtwarzania. Zacznij od niskiego poziomu głośników lub słuchawek.

Dla cichej notatki głosowej wypróbuj **+6 dB**. Aby ściszyć muzykę w tle pod mową, wypróbuj **−6 dB**. Zmiany te w przybliżeniu podwajają lub zmniejszają o połowę amplitudę sygnału, a nie odczuwaną głośność. To samo wzmocnienie dotyczy obu kanałów stereo i szumu tła.

## Dlaczego wzmocnienie ograniczono?

Narzędzie sprawdza największą wartość bezwzględną próbki w obu kanałach. Jeśli szczyt wynosi −3 dBFS i żądasz +6 dB, można zastosować tylko **+3 dB** przed osiągnięciem cyfrowego maksimum. Zapobiega to obcinaniu próbek. Nie naprawia istniejących zniekształceń ani nie mierzy szczytów między próbkami.

Dla spójnej odczuwanej głośności nagrań użyj [normalizatora głośności](/pl/tools/audio-loudness-normalizer/). Aby osobno zmienić basy lub wysokie tony, użyj [korektora dźwięku](/pl/tools/audio-equalizer/).

## Jakich formatów można użyć?

Typowe formaty wejściowe to MP3, WAV, FLAC, M4A i OGG, zależnie od przeglądarki. Przetwarzanie odbywa się na urządzeniu. Wynik to 16-bitowy WAV 48 kHz z oryginalnym układem mono lub stereo. Może być większy od skompresowanego źródła. Dłuższe nagrania najpierw [przytnij](/pl/tools/audio-trimmer-merger/) do pięciu minut.
