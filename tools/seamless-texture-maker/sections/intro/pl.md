## Jak zrobić teksturę bez szwów ze zdjęcia

Wybierz równomiernie oświetlone zbliżenie kamienia, piasku, trawy lub papieru. Przełączaj między widokami **Oryginał** i **Powtórzenie**, aby porównać układ 3 × 3 przed połączeniem krawędzi i po nim. Sprawdź miejsca, w których spotykają się cztery rogi. Widok **Jeden kafelek** pokazuje obraz przeznaczony do pobrania.

Zacznij od nakładania 20%. Zwiększ je, jeśli nadal widać wyraźną prostą linię. Zmniejsz je, jeśli szczegóły wyglądają na podwojone. Narzędzie łączy przeciwległe krawędzie w poziomie i pionie, uwzględniając przezroczystość. Nie wyrówna rzędów cegieł, nie usunie mocnego cienia ani nie ukryje charakterystycznego obiektu powtarzającego się w każdym kafelku. Najpierw [przytnij obraz](../image-cropper/), aby usunąć takie elementy.

## Dlaczego plik PNG jest mniejszy od obrazu?

Nakładanie wykorzystuje część zdjęcia dwa razy. Dla zdjęcia **1000 × 600 px** przy 20% lewa i prawa krawędź współdzielą pas o szerokości 200 px, a górna i dolna pas o szerokości 120 px. Powstały kafelek ma wymiary **800 × 480 px**. Każdy obszar nakładania jest zaokrąglany do pełnego piksela i ma co najmniej trzy piksele.

## Jak używać powtarzanej tekstury

Pobrany plik zawiera jeden kafelek PNG niezależnie od trybu podglądu. Aby użyć go jako tła strony, ustaw w CSS `background-repeat: repeat`. W materiale 3D ustaw powtarzanie w obu osiach. Przy mapie wysokości w skali szarości [generator map normalnych](../normal-map-generator/) może uwzględnić połączenie krawędzi podczas obliczania szczegółów powierzchni.
