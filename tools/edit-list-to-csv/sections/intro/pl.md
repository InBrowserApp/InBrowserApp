## Przygotuj listę klipów do postprodukcji

Wybierz plik EDL w formacie CMX 3600 lub FCPXML z Final Cut Pro. W przypadku EDL wybierz klatkaż projektu, z którego wyeksportowano plik. Przejrzyj podgląd i pominięte pozycje, a następnie wybierz **Pobierz CSV**, aby przekazać listę klipów do korekcji barwnej, pracy nad dźwiękiem lub zespołowi produkcji. Plik jest przetwarzany w przeglądarce.

## Jak odczytać punkty wejścia i wyjścia?

Punkty wejścia i wyjścia w źródle wskazują wykorzystany fragment materiału. Punkty na osi czasu pokazują, gdzie ten fragment znajduje się w montażu. Punkt wyjścia wypada tuż po ostatniej klatce. Czas trwania jest mierzony na osi czasu. CSV zachowuje kody czasowe i nazwy rolek z EDL. Dla FCPXML podaje kody czasowe z dokładnością do klatki, gdy czasy odpowiadają klatkom przy zadeklarowanym klatkażu, a dokładne wartości w sekundach zapisuje w osobnych kolumnach.

## Które operacje montażowe trafiają na listę?

Zdarzenia z CMX 3600 zachowują kody operacji montażowych. Obsługiwane są projekty Final Cut Pro z klipami odwołującymi się bezpośrednio do materiałów, także klipy dołączone do obsługiwanych klipów lub przerw. Klipy złożone, wielokamerowe, zsynchronizowane i o zmienionej prędkości trafiają na listę pominiętych pozycji, jeśli nie można ustalić ich materiału źródłowego i czasu. Jeśli masz pakiet FCPXML, otwórz znajdujący się w nim plik XML. Przy przekazywaniu materiałów sprawdzaj listę klipów razem z oryginalnym projektem.

[Instrukcja Adobe dotycząca eksportu EDL](https://helpx.adobe.com/uk/premiere/desktop/render-and-export/export-files/export-a-project-as-an-edl-file.html) · [Dokumentacja atrybutów czasowych FCPXML firmy Apple](https://developer.apple.com/documentation/professional-video-applications/timing-attributes)
