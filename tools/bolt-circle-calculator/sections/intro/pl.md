## Jak rozmieścić otwory na okręgu

Średnica okręgu podziałowego (PCD) to średnica okręgu przechodzącego przez **środki** otworów. Średnica zewnętrzna kołnierza może być znacznie większa. Podaj PCD i liczbę równomiernie rozmieszczonych otworów, a następnie ustaw współrzędne środka zgodnie z początkiem układu na rysunku.

Pierwszy kąt jest mierzony od dodatniego kierunku osi X w stronę dodatniego kierunku osi Y. Użyj 0° dla skrajnego prawego otworu lub 90° dla górnego. Zmiana kierunku numeracji nie przesuwa pierwszego otworu. Tabela zawsze podaje kąty mierzone przeciwnie do ruchu wskazówek zegara od dodatniego kierunku osi X.

## Jak wyznaczyć PCD z sąsiednich otworów

Zmierz odległość w linii prostej między środkami dwóch sąsiednich otworów, a nie długość łuku. Przy jednakowych otworach zmierz odległość między dalszymi krawędziami wzdłuż linii środków i odejmij średnicę jednego otworu. Metoda działa także przy nieparzystej liczbie otworów.

Dla N otworów podziałka kątowa wynosi 360° / N. Odległość między sąsiednimi środkami wynosi PCD × sin(180° / N). Podziel tę odległość przez ten sam sinus, aby obliczyć PCD. Dla sześciu otworów odległych od siebie o 50 mm PCD wynosi 100 mm, a podziałka 60°.

## Sprawdź współrzędne przed obróbką

Dla kąta θ i promienia R = PCD / 2 dodaj R × cos(θ) do współrzędnej X środka oraz R × sin(θ) do współrzędnej Y środka. W powyższym przykładzie ze środkiem w (0; 0) dwa pierwsze otwory pod kątem 0° i 60° znajdują się w punktach (50; 0) oraz w przybliżeniu (25; 43,30127) mm.

Skopiuj tabelę lub zapisz ją jako CSV. Po podaniu średnicy otworu plik DXF zawiera tylko okręgi otworów w wybranych jednostkach. Otwórz go w [przeglądarce DXF](../dxf-viewer/) i sprawdź skalę, odległości od krawędzi oraz prześwity względem rysunku. Kalkulator nie dobiera elementów złącznych ani nie sprawdza nośności. Do obliczenia obwodu i pola użyj [kalkulatora koła](../circle-calculator/).
