## Upakowywanie sprite’ów PNG w atlasie tekstur

Otwórz **Upakuj sprite’y** i dodaj osobne, statyczne obrazy PNG. Sprite’y mogą mieć różne wymiary. Narzędzie układa je blisko siebie w oryginalnej skali, zachowując ich przezroczystość i orientację. Ustaw **Odstęp między sprite’ami (px)**, aby zostawić miejsce między sąsiadującymi obrazami. Sprawdź podgląd i wymiary atlasu.

## Dzielenie arkusza sprite’ów według siatki lub współrzędnych

Otwórz **Podziel arkusz** i wybierz atlas PNG. Jeśli komórki mają ten sam rozmiar, wybierz **Siatka** i podaj liczbę wierszy i kolumn. Uwzględnij odstępy między komórkami i margines zewnętrzny, które już występują w obrazie. Przed zapisem sprawdź obrysy klatek. Dla układu nieregularnego wybierz **JSON atlasu** i dodaj plik ze współrzędnymi dla tego atlasu, na przykład wygenerowany przez to narzędzie. Obsługiwany format JSON Hash opisuje sprite’y bez obrotu i przycięcia.

## Zapisywanie atlasu lub wyodrębnionych plików PNG

Wybierz **Pobierz atlas jako ZIP**, aby otrzymać atlas PNG i odpowiadający mu plik JSON. JSON zawiera współrzędne i wymiary w pikselach, dzięki którym zgodny silnik gry może odnaleźć sprite’a według nazwy. **Pobierz sprite’y jako ZIP** zapisuje osobny PNG dla każdej klatki. Nazwy są pobierane z pliku JSON lub przypisywane zgodnie z kolejnością czytania siatki. Narzędzie obsługuje statyczne arkusze sprite’ów i przetwarza je lokalnie w przeglądarce.
