## Jak przyspieszyć lub zwolnić GIF

Otwórz animowany GIF lub wypróbuj odbijającą się piłkę. Wybierz prędkość albo przesuń suwak. Wybierz **Odtwórz**, aby zobaczyć podgląd. Zmiana prędkości zatrzymuje podgląd, by można było zacząć od pierwszej klatki. Przy 1× sprawdzisz oryginał. Pobierz nowy GIF, gdy czas będzie odpowiedni.

Użyj 0,5×, aby dać widzom więcej czasu na przeczytanie nagrania ekranu. Trzysekundowa animacja potrwa około sześciu sekund. Przy 2× potrwa około 1,5 sekundy. Wyświetlane czasy dotyczą jednego przebiegu niezależnie od liczby powtórzeń.

## Dlaczego czas może różnić się od docelowego?

GIF zapisuje opóźnienia w krokach co 10 ms. Narzędzie dzieli opóźnienie każdej klatki przez prędkość, stosuje ograniczenia i zaokrągla sumę bieżącą do najbliższych 10 ms. Dzięki temu zaokrąglenie rozkłada się między klatki. Przy 2× dwie kolejne klatki po 50 ms na początku stają się klatkami 30 ms i 20 ms, zachowując łączny czas 50 ms.

Wiele przeglądarek wyświetla klatki z brakującym opóźnieniem lub opóźnieniem poniżej 20 ms przez około 100 ms. Narzędzie używa tego przybliżenia. Zmienione opóźnienia mieszczą się między 20 ms a 655,35 sekundy. GIF mający już 20 ms na klatkę nie może tu odtwarzać się szybciej. Rzeczywiste odtwarzanie może zależeć od programu.

## Co pozostaje w pliku?

Narzędzie zmienia czas bez ponownego kodowania obrazów. Kolejność klatek, wymiary, kolory, przezroczystość, ustawienia pętli i osadzone metadane pozostają bez zmian. Rozmiar pliku zwykle zmienia się niewiele. Aby go zmniejszyć, użyj [kompresora GIF](/pl/tools/gif-compressor/) lub [zmień rozmiar GIF-a](/pl/tools/gif-resizer/).

Przetwarzanie odbywa się w tej przeglądarce. Wybierz animowany GIF do 25 MB i 500 klatek. Każdy bok może mieć do 4096 pikseli. Iloczyn szerokości, wysokości i liczby klatek nie może przekraczać 100 milionów pikseli.
