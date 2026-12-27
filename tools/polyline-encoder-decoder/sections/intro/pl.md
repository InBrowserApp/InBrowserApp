## Jak zdekodować trasę

Wybierz **Dekoduj** i wklej zakodowaną polilinię z odpowiedzi usługi wyznaczania tras. Skopiuj współrzędne lub sprawdź kształt na mapie offline. Każdy wiersz zaczyna się od szerokości geograficznej, a następnie podaje długość. W GeoJSON kolejność jest odwrotna. Jeśli masz już trasę GeoJSON, otwórz ją w [przeglądarce GeoJSON](../geojson-viewer/).

Na przykład [przykład Google Maps](https://developers.google.com/maps/documentation/utilities/polylinealgorithm?hl=pl) z pięcioma miejscami po przecinku dekoduje się do trzech punktów:

```text
38.5, -120.2
40.7, -120.95
43.252, -126.453
```

Aby wykonać operację odwrotną, wybierz **Koduj** i wpisz jedną parę w każdym wierszu. Oddziel wartości przecinkiem lub użyj średnika przy przecinkach dziesiętnych, jak w `38,5; -120,2`. Puste wiersze są pomijane. Kolejność punktów ma znaczenie.

## Jaką dokładność wybrać?

Użyj **5** dla standardowego formatu zakodowanej polilinii Google i **6** dla `polyline6` w usługach takich jak OSRM. Ciąg nie przechowuje tego ustawienia. Błędna dokładność może dać poprawne współrzędne dziesięć razy za małe lub za duże. Przed użyciem wyniku sprawdź znany punkt.

Kodowanie zaokrągla współrzędne do wybranej dokładności i zapisuje zmiany między kolejnymi punktami. Dekodowanie nie odzyska cyfr utraconych przy zaokrąglaniu. Mapa łączy punkty bez wyszukiwania dróg i wysyłania współrzędnych do serwera map.

## Dlaczego nie można zdekodować polilinii?

Odwrotny ukośnik w ciągu JSON jest zapisywany jako `\\`. Najpierw przetwórz JSON i wklej rzeczywistą wartość z jednym odwrotnym ukośnikiem dla każdej pary znaków ucieczki. Nie dodawaj cudzysłowów ani wartości zakodowanej do URL. Narzędzie obsługuje dwuwymiarowe polilinie w formacie Google, ale nie HERE Flexible Polyline.

Aby utworzyć ślad GPX, dodaj nagłówki szerokości i długości geograficznej i użyj [konwertera CSV na GPX](../csv-to-gpx-converter/).
