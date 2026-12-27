## Przekształcanie Plus Code na współrzędne GPS

Plus Code, zwany także Open Location Code, identyfikuje prostokątny obszar. Może wskazywać wejście dla dostawy lub miejsce spotkania bez adresu ulicznego. Wklej pełny kod ze znakiem plus, aby otrzymać środek i oba narożniki. Współrzędne pozostają w przeglądarce.

Na przykład środek `8FVC2222+22` to `47.0000625, 8.0000625`. Pierwsza liczba to szerokość geograficzna, a druga długość. Każdy punkt wewnątrz komórki ma ten sam kod, więc dekodowanie nie odzyska pierwotnego odczytu GPS.

## Jak używać krótkiego Plus Code

Lokalny adres może zawierać tylko `2222+22` i nazwę miejsca. Wpisz sam kod i podaj pobliski punkt, na przykład `47, 8` dla tego przykładu. Konwerter odtwarza brakujący prefiks, szukając najbliższej pasującej komórki. Nie wyszukuje nazw miejsc.

Ten sam krótki kod może wskazywać wiele miejsc. Odległy punkt odniesienia może dać błędny wynik. Sprawdź odtworzone współrzędne i udostępnij pełny kod, jeśli odbiorca jest gdzie indziej.

## Wybór dokładności

Aby wygenerować kod, wpisz szerokość i długość w stopniach dziesiętnych. Dla stopni, minut i sekund użyj najpierw [konwertera współrzędnych](/pl/tools/dms-coordinate-converter/). Przy przecinkach dziesiętnych wpisz `47,0000625; 8,0000625`.

Domyślne 10 znaków nie obejmuje znaku plus. Na równiku daje to komórkę o wysokości około 14 metrów i szerokości do 14 metrów. Jedenasty znak dzieli komórkę na pięć wierszy i cztery kolumny. Więcej cyfr nie zwiększa dokładności czujnika GPS. [Specyfikacja Open Location Code](https://github.com/google/open-location-code/blob/main/Documentation/Specification/specification.md) określa maksymalnie 15 znaków znaczących. Dla innej siatki użyj [konwertera Geohash](/pl/tools/geohash-encoder-decoder/).
