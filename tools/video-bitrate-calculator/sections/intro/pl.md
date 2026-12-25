## Jaka przepływność wideo mieści się w limicie rozmiaru?

Wybierz **Przepływność wideo**, wpisz czas i rozmiar docelowy, a następnie łączną przepływność ścieżek audio. Skopiuj wynik w kbps do ustawienia średniej przepływności kodera. Dla filmu bez dźwięku wpisz 0.

Na przykład 10 minut filmu to 600 sekund. Rozmiar 150 MB pozwala na łącznie 2000 kbps. Przy audio 128 kbps dla wideo pozostaje **1872 kbps**.

`150 × 8000 ÷ 600 − 128 = 1872 kbps`

Kalkulator zaokrągla dostępną przepływność wideo w dół do pełnych kbps. Bajt ma osiem bitów. Jednostki są dziesiętne: 1 MB to 8000 kilobitów, 1 GB to 1000 MB, a 1 Mbps to 1000 kbps.

## Oszacuj rozmiar pliku przed nagraniem

Wybierz **Rozmiar pliku** i wpisz średnie przepływności wideo i audio. Dla godziny wideo 8 Mbps i audio 128 kbps szacowany rozmiar to **3657,6 MB**.

`(8000 + 128) × 3600 ÷ 8000 = 3657,6 MB`

Dla wideo o zmiennej przepływności użyj średnich wartości. Sama wartość szczytowa lub rozdzielczość nie przewidzi rozmiaru. Metadane kontenera, napisy i różnice kodowania mogą spowodować przekroczenie limitu. Zostaw zapas i sprawdź końcowy plik.

Do sprawdzenia nagrania użyj [Przeglądarki informacji o multimediach](/pl/tools/media-info-viewer/). Aby zmniejszyć gotowy plik, użyj narzędzia [Kompresja wideo](/pl/tools/video-compressor/).
