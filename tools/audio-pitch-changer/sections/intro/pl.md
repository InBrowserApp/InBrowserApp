## Jak zmienić tonację utworu

Wybierz podkład lub wypróbuj dźwięk z trzema tonami. Ustaw **Zmiana wysokości (półtony)** i wybierz **Zmień wysokość**. Porównaj oryginał i zmienione nagranie za pomocą dwóch odtwarzaczy. Jeśli najwyższe dźwięki trudno zaśpiewać, zacznij od −2, aby obniżyć utwór o cały ton.

Każdy krok to jeden półton. Przejście z C do D to +2, a z C w dół do H to −1. Zmiana o +12 podwyższa każdy dźwięk o oktawę. Dźwięk odniesienia pokazuje, jak dźwięk 440 Hz zmienia się przy wybranym ustawieniu. Nie mierzy tonacji pliku.

## Czy tempo pozostanie takie samo?

Narzędzie skaluje częstotliwości według `2^(n/12)`, gdzie `n` to zmiana w półtonach. Przy −12 dźwięk 440 Hz zmienia się w 220 Hz. Narzędzie kompensuje zmianę prędkości, rozciągając lub skracając dźwięk w czasie. Rytm zachowuje w przybliżeniu pierwotne tempo, a czas trwania może się nieznacznie różnić.

Efekt obejmuje cały miks, w tym wokal i perkusję. Duże zmiany mogą zmienić charakter głosu lub rozmyć ostre początki dźwięków. Do wolniejszego ćwiczenia przy pierwotnej wysokości użyj [narzędzia do zmiany szybkości audio](/pl/tools/audio-speed-changer/).

## Co mogę pobrać?

Przeglądarka przetwarza pierwszą ścieżkę audio lokalnie i eksportuje WAV 48 kHz, 16-bit PCM z maksymalnie dwoma kanałami. Wynik jest ograniczony do 10 minut. W przypadku dłuższego utworu najpierw [wytnij potrzebny fragment](/pl/tools/audio-trimmer-merger/). Dla pliku MIDI użyj [transpozycji MIDI](/pl/tools/midi-transposer/), aby zmienić nuty bezpośrednio.
