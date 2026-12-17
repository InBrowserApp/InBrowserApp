## Znajdź częstotliwość dźwięku

Wprowadź nazwę dźwięku, częstotliwość w hercach lub numer nuty MIDI. Pozostałe dwa pola aktualizują się podczas pisania. Użyj liter od A do G, a po nich numeru oktawy. Dla czarnego klawisza fortepianu możesz podać krzyżyk lub bemol. Na przykład `F#4` i `Gb4` mają tę samą wysokość w stroju równomiernie temperowanym.

W zapisie anglosaskim `B` oznacza polskie H, a `Bb` odpowiada polskiemu B.

Przy A4 ustawionym na 440 Hz środkowe C to `C4`, nuta MIDI 60, o częstotliwości około 261,626 Hz. Niektóre programy muzyczne oznaczają środkowe C jako C3 lub C5. Użyj numeru MIDI 60, aby porównać ten sam klawisz w różnych programach.

## Co oznacza różnica w centach?

Wprowadź 445 Hz przy A4 ustawionym na 440 Hz. Najbliższy dźwięk to A4, a wprowadzona wartość jest wyższa o około 19,56 centa. Wartość ujemna oznacza, że jest ona niższa od dźwięku. Jeden półton to 100 centów.

Ustaw częstotliwość odniesienia A4 w zakresie od 400 do 480 Hz, dopasowując ją do instrumentu lub sesji. Ostatnio edytowana wartość pozostaje stała, a pozostałe się zmieniają. Aby zmierzyć dźwięk mikrofonem, użyj [tunera chromatycznego](/pl/tools/chromatic-tuner/).

## Jak przeliczać numery MIDI na herce

W dwunastodźwiękowym stroju równomiernie temperowanym wzrost o 12 półtonów podwaja częstotliwość. Dla numeru MIDI n częstotliwość w hercach wynosi `A4 × 2^((n − 69) / 12)`, gdzie A4 to częstotliwość odniesienia. MIDI 69 to A4, a MIDI 81 to A5.

Dla częstotliwości f obliczenie odwrotne to `69 + 12 × log₂(f / A4)`. Najbliższa liczba całkowita wskazuje dźwięk. Pozostała część półtonu pomnożona przez 100 daje różnicę w centach ze znakiem. Kalkulator przyjmuje wysokości, których najbliższy numer MIDI mieści się w zakresie od 0 do 127, od C−1 do G9.
