## Ile milisekund trwa jedna próbka audio?

Przy 48 kHz jedna próbka trwa około 0,020833 ms, a przy 44,1 kHz około 0,022676 ms. Użyj częstotliwości projektu w hercach, na przykład `48000`. Dla stereo licz ramki próbek. Lewa i prawa próbka w tej samej chwili tworzą jedną ramkę.

Aby przeliczyć próbki na milisekundy, pomnóż ich liczbę przez 1 000 i podziel przez częstotliwość próbkowania. Jeśli wtyczka zgłasza opóźnienie 480 próbek przy 48 kHz, wynosi ono `480 × 1000 / 48000 = 10 ms`. Przed przesunięciem klipu sprawdź, czy program audio już kompensuje to opóźnienie.

## Przeliczanie milisekund na próbki

Pomnóż czas w milisekundach przez częstotliwość próbkowania i podziel przez 1 000. Dla edycji 5 ms przy 44,1 kHz wynik to `5 × 44100 / 1000 = 220.5` próbki. Edytor przesuwający klipy o całe próbki potrzebuje wartości zaokrąglonej. Konwerter zaokrągla tu połowę w górę do 221 próbek, co daje około 5,011338 ms.

Dla opóźnienia opartego na tempie użyj najpierw [kalkulatora BPM na milisekundy](/pl/tools/bpm-to-ms-calculator/), a następnie wpisz tutaj otrzymany czas.

## Jakie opóźnienie dodaje bufor audio?

Bufor 256 próbek przy 48 kHz mieści około 5,333 ms dźwięku. Zmniejszenie bufora o połowę skraca ten czas o połowę i daje komputerowi mniej czasu na przetworzenie każdego bloku. Jeśli słyszysz trzaski lub przerwy, wypróbuj większy bufor.

Tabela pokazuje jeden bufor. Nagrywanie i monitoring mogą obejmować bufory wejściowe i wyjściowe, przetworniki, sterowniki oraz wtyczki. Rzeczywiste opóźnienie w obie strony zmierz za pomocą nagrania loopback. Do obliczenia miejsca na nagranie użyj [kalkulatora rozmiaru pliku audio](/pl/tools/audio-file-size-calculator/).
