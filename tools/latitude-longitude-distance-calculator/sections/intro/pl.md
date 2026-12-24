## Jaka jest odległość między współrzędnymi GPS?

Wklej każdą parę w kolejności **szerokość, długość geograficzna**, w stopniach dziesiętnych. Północ i wschód są dodatnie, a południe i zachód oznacza minus. Londyn leży w pobliżu `51.5074, -0.1278`. Przy przecinkach dziesiętnych oddziel wartości średnikiem: `51,5074; -0,1278`. Dla stopni, minut i sekund użyj najpierw [konwertera współrzędnych](/pl/tools/dms-coordinate-converter/).

## Odległość na elipsoidzie WGS 84

Obliczenie przebiega wzdłuż najkrótszej drogi na elipsoidzie WGS 84, modelu Ziemi lekko spłaszczonym przy biegunach. Obliczenie haversine używa kuli, więc wynik może się różnić. Odległość nie uwzględnia wysokości, terenu ani objazdów drogowych. Współrzędne pozostają w przeglądarce.

Od `0, 0` do `0, 1` wzdłuż równika odległość wynosi około **111,319 km**. Azymut początkowy to **90°**, a punkt środkowy `0, 0.5`. Mila międzynarodowa to 1 609,344 metra, a mila morska 1 852 metry.

## Azymut i geograficzny punkt środkowy

Azymut początkowy mierzy się zgodnie z ruchem wskazówek zegara od północy geograficznej w punkcie startowym. Może się zmieniać na trasie. Zamień punkty, aby znaleźć azymut powrotny. Na biegunie odniesieniem jest wpisana długość geograficzna.

Punkt środkowy leży w połowie drogi po powierzchni. Na przykład od `0, 179` do `0, -179` leży na południku 180°. Średnia długości geograficznych znalazłaby się po przeciwnej stronie Ziemi. Dla niektórych par punktów, w tym antypodów, istnieje kilka najkrótszych dróg.
