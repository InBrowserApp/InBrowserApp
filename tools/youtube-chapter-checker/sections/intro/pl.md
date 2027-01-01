## Dlaczego YouTube nie wyświetla rozdziałów mojego filmu?

Zgodnie z [zasadami YouTube dotyczącymi ręcznego dodawania rozdziałów](https://support.google.com/youtube/answer/9884579?hl=pl) pierwsza sygnatura czasowa musi mieć wartość `00:00`. Podaj co najmniej trzy sygnatury w kolejności rosnącej i do każdej dodaj tytuł. Każdy rozdział musi trwać co najmniej 10 sekund. Nawet jeśli czasy są poprawne, kanał może potrzebować dostępu do funkcji zaawansowanych.

Wklej samą listę rozdziałów. Kliknij numer wiersza w raporcie, aby edytować ten wiersz. Narzędzie zachowuje kolejność wpisów, dzięki czemu widać sygnatury w niewłaściwym miejscu. Gdy lista przejdzie weryfikację, skopiuj sformatowane wiersze do opisu filmu w YouTube Studio i zapisz zmiany. Rozdziały dodane ręcznie zastępują automatyczne.

## Jak sprawdzić ostatni rozdział?

Poniższa lista jest poprawna dla filmu o długości `01:00`.

- `00:00 Wstęp`
- `00:15 Ustawienia kamery`
- `00:50 Ostatnie ujęcie`

Ostatni rozdział trwa dokładnie 10 sekund. Gdyby zaczynał się od `00:51`, pozostałoby tylko dziewięć sekund. Aby to sprawdzić, podaj **długość gotowego filmu**. Bez niej narzędzie może porównać jedynie sąsiednie sygnatury czasowe.

## Jak przesunąć sygnatury czasowe po montażu?

Jeśli wydłużysz wstęp o pięć sekund, wpisz `+5`. Pierwszy rozdział nadal zacznie się od `00:00`, a kolejne od `00:20` i `00:55`. Jako nową długość filmu podaj `01:05`. Jeśli [wytniesz fragment ze środka filmu](/pl/tools/video-trimmer/), popraw tylko te wiersze, których to dotyczy.

Podawaj czas w pełnych sekundach. Na przykład `1:02:03` oznacza godzinę, dwie minuty i trzy sekundy. Narzędzie sprawdza tekst lokalnie. Nie analizuje filmu ani nie sprawdza uprawnień kanału. Aby utworzyć plik JSON w formacie Podcasting 2.0, użyj [generatora rozdziałów podcastu](/pl/tools/podcast-chapter-generator/).
