## Wybór sygnału do testu audio

- **Ton sinusoidalny** ma jedną stałą częstotliwość. Zacznij od dobrze słyszalnego tonu 440 Hz lub wypróbuj 1 000 Hz, aby porównać odtwarzanie tej samej częstotliwości na dwóch wyjściach.
- **Przemiatanie częstotliwości** przebiega w skali logarytmicznej, więc każda oktawa trwa tyle samo. Wypróbuj zakres od 20 do 200 Hz, aby wychwycić brzęczenie lub nagłe zmiany brzmienia głośnika lub subwoofera. Zamień częstotliwość początkową z końcową, aby częstotliwość malała.
- **Biały szum** zawiera energię w wielu częstotliwościach. Użyj go, aby szybko sprawdzić, czy dźwięk dociera do kanału, lub przeanalizuj go w narzędziu [Analizator widma audio](../audio-spectrum-analyzer/).

Ustaw **Czas trwania** od 1 do 30 sekund. Częstotliwości tonu i przemiatania można ustawić w zakresie 20–20 000 Hz. Wybierz **Odtwórz sygnał**, aby odsłuchać go w przeglądarce. Zacznij od niskiej głośności urządzenia i stopniowo ją zwiększaj.

## Sprawdzanie lewego i prawego kanału

Wybierz **Tylko lewy** i odtwórz ton sinusoidalny. Dźwięk powinien być słyszalny w lewym głośniku lub lewej słuchawce. Powtórz test z opcją **Tylko prawy**, aby sprawdzić drugą stronę. Jeśli przy teście jednego kanału słychać sygnał w obu słuchawkach, sprawdź ustawienie dźwięku mono w systemie i ewentualne przetwarzanie dźwięku na wyjściu. Opcja **Oba kanały** wysyła ten sam sygnał do obu kanałów.

## Zapisywanie pliku WAV dla innego urządzenia

Wybierz **Pobierz WAV**, aby zapisać plik stereo w formacie WAV z częstotliwością próbkowania 48 kHz i 16-bitowym kodowaniem PCM. Eksport wykorzystuje ten sam sygnał i ustawienia co odsłuch, w tym wyciszony kanał przy teście jednej strony. Krótkie przejście od ciszy na początku i do ciszy na końcu pomaga uniknąć trzasków.

**Poziom sygnału** ustawia amplitudę cyfrową odsłuchu i pliku WAV. Słyszana głośność zależy również od przeglądarki, ustawienia głośności systemowej, wzmacniacza i głośników lub słuchawek.
