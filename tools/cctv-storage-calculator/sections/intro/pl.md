## Ile miejsca na dysku potrzebują kamery?

Użyj średniego bitrate strumienia faktycznie nagrywanego przez NVR lub DVR, w tym dźwięku, jeśli jest włączony. Sama rozdzielczość i liczba klatek nie pozwalają przewidzieć bitrate. Dla kamer o tym samym harmonogramie i różnych bitrate dodaj wartości i podziel przez liczbę kamer.

Wpisz liczbę dni przechowywania. Jeśli masz już rejestrator, wpisz miejsce dostępne na nagrania po formatowaniu, uwzględnieniu RAID i przestrzeni zarezerwowanej, aby sprawdzić czas do nadpisania starszych klipów.

## Przykład czterech kamer

Cztery kamery nagrywające po 4 Mbps dają łącznie 16 Mbps. Podziel przez osiem, aby przeliczyć bity na bajty. Przy 2 MB na sekundę przez 86 400 sekund jeden dzień zajmuje **172,8 GB**. Używane są dziesiętne jednostki dysku: 1 TB to 1 000 GB.

`GB/dzień = liczba kamer × Mbps × godziny × 3 600 ÷ 8 000`

Na 30 dni ciągłego nagrywania potrzeba **5,184 TB** przed uwzględnieniem narzutu. Przy 6 TB dostępnego miejsca podziel 6 000 GB przez 172,8 GB dziennie, co daje około **34,72 dnia**.

## Co zmienia nagrywanie po wykryciu ruchu?

Jeśli zdarzenia obejmują jedną czwartą doby, wpisz 6 godzin. Te same kamery zużyją 1,296 TB w 30 dni. Uwzględnij sekundy nagrywane przed i po każdym wyzwoleniu. Sprawdź kilka dni dużego ruchu, ponieważ ruch, nocny szum obrazu i kodowanie ze zmiennym bitrate mogą zwiększyć zużycie.

Użyj [przeglądarki informacji o mediach](/pl/tools/media-info-viewer/) do sprawdzenia bitrate próbnego nagrania lub [kalkulatora bitrate wideo](/pl/tools/video-bitrate-calculator/) do oszacowania rozmiaru pojedynczego klipu.
