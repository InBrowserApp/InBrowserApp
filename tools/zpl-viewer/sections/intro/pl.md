## Sprawdź etykiety wysyłkowe ZPL przed drukiem

Kod ZPL (Zebra Programming Language) określa, jaki tekst, kody kreskowe i grafiki ma wydrukować drukarka termiczna. Otwórz plik `.zpl` lub `.txt` z systemu wysyłkowego lub magazynowego albo wklej kod bezpośrednio. Kliknij **Wczytaj przykład**, aby wypróbować etykietę wysyłkową o wymiarach 4 × 6 cali. Przeglądarka przetwarza pliki i etykiety na Twoim urządzeniu.

## Dopasuj rozmiar etykiety i rozdzielczość drukarki

Podaj szerokość i wysokość etykiety z rolki w calach lub milimetrach, wybierz rozdzielczość drukarki i kliknij **Wyświetl podgląd**. Na przykład etykieta o wymiarach 4 × 6 cali przy rozdzielczości 203 DPI zajmuje 812 × 1218 punktów. Współrzędne ZPL są podawane w punktach drukarki, więc przy 300 DPI ten sam kod może zająć inną powierzchnię.

Sprawdź, czy kody kreskowe i tekst mieszczą się na białym polu etykiety. Jeśli zawartość dochodzi do krawędzi, sprawdź wybrany rozmiar i rozdzielczość, a następnie przyjrzyj się poleceniom takim jak `^FO` (początek pola), `^PW` (szerokość druku) i `^LL` (długość etykiety). Etykiety korzystające z czcionek, grafik lub szablonów zapisanych wyłącznie w drukarce mogą w podglądzie wyglądać inaczej.

## Zapisz ZPL jako PDF w rozmiarze etykiety

Po sprawdzeniu podglądu kliknij **Pobierz PDF**. W pliku PDF każda etykieta zajmuje osobną stronę o podanych wcześniej wymiarach. Drukując PDF, wybierz **Rozmiar rzeczywisty** lub **100%**, aby zachować te wymiary. Jeśli plik zawiera kilka etykiet, przejrzyj każdą z nich za pomocą przycisków w podglądzie przed pobraniem.
