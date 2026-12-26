## Zamiana współrzędnych na geohash

Wpisz najpierw szerokość, a potem długość geograficzną w stopniach dziesiętnych. Na przykład `42.6, -5.6` daje `ezs42` przy długości pięciu znaków. Jeśli używasz przecinków dziesiętnych, wpisz `42,6; -5,6`. Dla współrzędnych w stopniach, minutach i sekundach użyj najpierw [konwertera współrzędnych](/pl/tools/dms-coordinate-converter/).

Aby zdekodować geohash, wklej kod i skopiuj środek lub jeden z narożników. Pary współrzędnych są zawsze w kolejności **szerokość, długość geograficzna**. GeoJSON używa odwrotnej kolejności. Wszystkie obliczenia odbywają się w przeglądarce bez wysyłania współrzędnych do serwisu mapowego.

## Dlaczego zdekodowany punkt jest inny?

Geohash oznacza prostokątną komórkę siatki. Dekodowanie `ezs42` daje jej środek: `42.60498046875, -5.60302734375`. Każdy punkt w komórce ma ten sam kod, więc nie można odtworzyć pierwotnego punktu na podstawie samego kodu. Południowo-zachodni i północno-wschodni narożnik wyznaczają prostokąt ograniczający.

## Jak długość wpływa na dokładność?

Geohash dzieli naprzemiennie długość i szerokość geograficzną, zaczynając od długości. Każdy znak koduje pięć decyzji i dzieli poprzednią komórkę na 32 mniejsze. Skrócenie kodu daje większą komórkę nadrzędną. Rozmiar jest szacowany na podstawie szerokości na równoleżniku środka i wysokości wzdłuż południka, przy założeniu kulistego modelu Ziemi. Komórki zwężają się w kierunku biegunów.

Pobliskie punkty mogą leżeć po przeciwnych stronach granicy siatki i mieć bardzo różne prefiksy. Aby zmierzyć odległość, użyj [kalkulatora odległości GPS](/pl/tools/latitude-longitude-distance-calculator/) z oryginalnymi współrzędnymi.
