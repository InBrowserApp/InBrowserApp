## Ile plastiku trafia na wydruk w ciągu sekundy?

Użyj szerokości linii ze slicera. Może się różnić od średnicy dyszy. Podaj wysokość warstwy i prędkość druku linii w mm/s. Pomiń przejazdy bez ekstruzji. Przepływ objętościowy w mm³/s określa objętość stopionego tworzywa wytłaczanego w ciągu sekundy. Przy mnożniku ekstruzji 100% slicer używa objętości nominalnej. Zmiana procentu wpływa na ilość wytłaczanego tworzywa.

Dla przekroju prostokątnego pomnóż szerokość przez wysokość, a następnie pole przekroju przez prędkość. Przy szerokości 0,45 mm, wysokości 0,2 mm i prędkości 100 mm/s pole wynosi 0,09 mm², a wymagany przepływ 9 mm³/s.

## Jaką prędkość umożliwia hotend?

Podziel zmierzony limit przepływu przez pole przekroju. Przy tych samych wymiarach 12 mm³/s daje około 133,33 mm/s. W modelu prostokątnym podwojenie samej wysokości warstwy zmniejsza tę prędkość o połowę. Osobno sprawdź szersze linie wypełnienia i grubszą pierwszą warstwę.

Limit jest przykładowy. Wykonaj test z docelową dyszą, filamentem i temperaturą. Zostaw zapas na równomierną ekstruzję. Przyspieszenie, chłodzenie i krótkie odcinki mogą ograniczyć rzeczywistą prędkość. Do kontroli ścieżek przyda się [Przeglądarka plików G-code](../gcode-viewer/), a do sprawdzenia szpuli [Kalkulator pozostałego filamentu](../remaining-filament-calculator/).

## Kiedy wybrać zaokrąglone końce?

Niektóre slicery przybliżają przekrój linii dociśniętej do poprzedniej warstwy prostokątem z półkolem po obu stronach. Dla szerokości w i wysokości h pole wynosi `(w − h) × h + π × h² / 4`. W przykładzie daje to około 8,14 mm³/s. Wybierz model zgodny ze slicerem. Nitka zawieszona w powietrzu podczas drukowania mostu ma inny kształt.
