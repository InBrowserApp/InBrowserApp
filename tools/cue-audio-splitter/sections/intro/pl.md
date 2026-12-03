## Jak podzielić album FLAC lub WAV za pomocą pliku CUE

1. Wybierz lub upuść plik z całym albumem i pasujący do niego plik `.cue`. Możesz je dodać razem lub po kolei.
2. Sprawdź na liście tytuły utworów, czasy ich rozpoczęcia i długości. Jeśli czasy się nie zgadzają, zastąp plik CUE tym, który był dołączony do albumu.
3. Wybierz **Podziel na utwory**. Pobierz dowolny utwór osobno lub wybierz **Pobierz wszystko jako ZIP**, aby zapisać cały zestaw.

Z albumu FLAC powstają pliki FLAC, a z albumu WAV PCM pliki WAV. Narzędzie obsługuje dźwięk 16- i 24-bitowy oraz zachowuje próbki, częstotliwość próbkowania i kanały. Nazwy plików zawierają numery i tytuły utworów, a w tagach plików zapisywane są dostępne informacje o tytule, wykonawcy, albumie i numerze utworu. Pliki są przetwarzane na Twoim urządzeniu.

## Jak plik CUE wyznacza granice utworów

Plik CUE to plik tekstowy z wykazem utworów w jednym nagraniu. Każdy wpis `INDEX 01` podaje początek utworu w minutach, sekundach i ramkach CD. Na przykład `03:12:37` oznacza 3 minuty, 12 sekund i 37/75 sekundy. Narzędzie dzieli nagranie w miejscach odpowiadających tym próbkom dźwięku.

Dźwięk od początku odcinka poprzedzającego utwór, oznaczonego jako `INDEX 00`, do następnego `INDEX 01` pozostaje w poprzednim utworze. Dźwięk przed początkiem pierwszego utworu zostaje do niego dołączony, więc podział obejmuje całe nagranie. Jeśli plik CUE odwołuje się do kilku plików, użyj takiego, który opisuje tylko plik albumu przeznaczony do podziału.

## Dlaczego w niektórych tytułach widać błędne znaki?

Starsze pliki CUE mogą używać kodowania tekstu typowego dla danego regionu. Jeśli pojawi się opcja wyboru kodowania, przed podziałem wybierz to, które poprawnie wyświetla tytuły. Możesz też zapisać plik CUE w edytorze tekstu w kodowaniu UTF-8 i otworzyć go ponownie.
