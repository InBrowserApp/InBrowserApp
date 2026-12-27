## Znajdź swój lokator Maidenhead

Podaj najpierw szerokość, a następnie długość geograficzną w stopniach dziesiętnych. Na przykład `41.7148, -72.727` daje lokator o sześciu znakach `FN31pr`. Przy przecinkach dziesiętnych oddziel współrzędne średnikiem, jak w `41,7148; -72,727`. Stopnie, minuty i sekundy przeliczysz w [konwerterze szerokości i długości](../dms-coordinate-converter/).

Krótkofalowcy używają lokatorów Maidenhead, zwanych też lokatorami QTH, do wymiany przybliżonego położenia podczas łączności i w dziennikach zawodów. Lokator opisuje obszar. Wpisanie `fn31PR` zwraca środek tego obszaru, około `41.7291667, -72.7083333`. Z kodu nie można odzyskać pierwotnych współrzędnych stacji.

## Jak dokładny jest lokator?

Każda para koduje najpierw długość, a potem szerokość geograficzną. Więcej par zmniejsza obszar i precyzuje położenie. Wybierz dokładność wymaganą przez korespondenta lub regulamin zawodów.

- `FN` to pole o wymiarach 20° długości i 10° szerokości.
- `FN31` to kwadrat o wymiarach 2° na 1°.
- `FN31pr` to podkwadrat o wymiarach 5 na 2,5 minuty kątowej.
- `FN31pr21` to rozszerzony kwadrat o wymiarach 30 na 15 sekund kątowych.

Szerokość w kilometrach maleje w stronę biegunów. Punkt na wewnętrznej granicy trafia do komórki na północ lub wschód. Dla granic zewnętrznych +90° i +180° używane są ostatni wiersz i kolumna.

## Odległość i azymut między lokatorami

Wpisz drugi lokator, aby oszacować najkrótszą odległość po powierzchni elipsoidy WGS 84. Azymut początkowy jest liczony zgodnie z ruchem wskazówek zegara od północy geograficznej, ze środka pierwszego pola. Oba końce to środki pól, nawet gdy podano współrzędne. Zmiana długości lokatora może więc zmienić wynik.

Odległość ta nie uwzględnia propagacji radiowej. Dla znanych pozycji stacji użyj kalkulatora [odległości między współrzędnymi GPS](../latitude-longitude-distance-calculator/). Wszystkie obliczenia odbywają się lokalnie, bez żądania dostępu do lokalizacji.
