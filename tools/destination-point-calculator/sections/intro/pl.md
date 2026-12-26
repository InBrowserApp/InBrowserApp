## Wyznacz współrzędne z namiaru i odległości

Aby wyznaczyć punkt z podpowiedzi geocachingowej lub notatki terenowej, wpisz najpierw szerokość, a potem długość punktu początkowego. Użyj stopni dziesiętnych, na przykład `51.5074, -0.1278`. Przy przecinkach dziesiętnych oddziel liczby średnikiem. W razie potrzeby najpierw przelicz [stopnie, minuty i sekundy](../dms-coordinate-converter/).

Wpisz kierunek zgodnie z ruchem wskazówek zegara od północy geograficznej. Namiar 0° lub 360° wskazuje północ, 90° wschód, 180° południe, a 270° zachód. Odczyt kompasu magnetycznego wymaga poprawki na lokalną deklinację magnetyczną. Wybierz jednostkę odległości i skopiuj cel lub użyj go jako początku następnego odcinka. Współrzędne pozostają w przeglądarce.

## Jak obliczany jest punkt końcowy

Obliczenie przebiega po geodezyjnej na elipsoidzie WGS 84. Z punktu `0, 0` podróż 111319,49 m na wschód wzdłuż równika prowadzi w przybliżeniu do `0, 1`. Po przekroczeniu południka 180° długość zmienia się ze wschodniej na zachodnią lub odwrotnie.

Namiar końcowy to kierunek podróży w chwili dotarcia. Może różnić się od początkowego, ponieważ południki zbiegają się. Obliczenie pomija drogi, wysokość i teren. Aby znaleźć najkrótszą odległość po powierzchni i namiar początkowy między znanymi punktami, użyj [odległości między współrzędnymi GPS](../latitude-longitude-distance-calculator/).
