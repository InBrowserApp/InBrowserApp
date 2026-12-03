## Jak przekonwertować napisy Blu-ray SUP lub PGS na SRT za pomocą OCR

1. Otwórz osobny plik `.sup` lub `.pgs` wyeksportowany ze ścieżki napisów Blu-ray. Narzędzie odczyta obrazy napisów i znaczniki czasu na Twoim urządzeniu.
2. Wybierz język tekstu widocznego na obrazach i kliknij **Rozpoznaj tekst**. Przeglądarka wczyta silnik OCR i dane językowe, a następnie przetworzy obrazy lokalnie.
3. Użyj przycisków **Poprzedni**, **Następny** lub **Przejdź do napisu**, aby sprawdzić obrazy i nanieść poprawki w tekście. Wybierz **Pobierz SRT**, aby zapisać sprawdzone napisy z oryginalnymi czasami wyświetlania.

## Dlaczego napisy PGS wymagają rozpoznawania tekstu?

PGS przechowuje każdy napis jako bitmapę. Słowa są widoczne na obrazie, a do utworzenia pliku SRT potrzebne są znaki tekstowe. OCR rozpoznaje je na każdym obrazie. Sprawdź pisownię, interpunkcję i podział na wiersze, zwłaszcza w tekstach stylizowanych, na szyldach i w napisach końcowych. Jeśli OCR pominie napis, możesz wpisać go ręcznie. Ponowne uruchomienie OCR uzupełnia puste pozycje i zachowuje wprowadzony wcześniej tekst.

## Co dzieje się z czasami wyświetlania napisów?

Konwerter zapisuje w SRT czasy pojawienia się i zniknięcia napisów z pliku źródłowego z dokładnością do milisekundy. Na przykład obraz wyświetlany od `00:00:01,023` do `00:00:03,017` zachowa ten sam przedział czasu po wyeksportowaniu do SRT. Narzędzie pomija napisy bez tekstu lub czasu zakończenia. SRT zapisuje tekst i znaczniki czasu, więc położenie obrazów, kolory i style pisma przepadają podczas konwersji.
