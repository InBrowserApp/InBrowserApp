## Ile filamentu zostało na szpuli?

Zdejmij klipsy i adaptery, a następnie zważ szpulę z pozostałym filamentem. Użyj masy pustej szpuli (tary) podanej przez producenta lub zważ identyczną pustą szpulę. Masa netto na etykiecie oznacza początkową ilość filamentu i nie nadaje się do obliczeń jako tara.

Od wyniku ważenia odejmij tarę. Jeśli całość waży 500 g, a pusta szpula 200 g, pozostaje **300 g filamentu**. Gdy slicer przewiduje zużycie 325 g, brakuje 25 g. Uwzględnij zużycie tego materiału na podpory, brim i czyszczenie dyszy. Zostaw zapas na błąd wagi i końcówkę filamentu, której drukarka nie zdoła pobrać.

## Jak przeliczyć masę filamentu na długość?

Wybierz materiał i sprawdź średnicę na szpuli. Domyślne gęstości są przybliżone. W przypadku mieszanek i filamentów z wypełniaczami wybierz własny materiał i wpisz gęstość z karty technicznej.

Metr okrągłego filamentu o średnicy `d` wyrażonej w milimetrach ma objętość `π × (d / 2)²` cm³. Pomnóż ją przez gęstość w g/cm³, aby uzyskać masę jednego metra w gramach. Podziel pozostałą masę w gramach przez tę wartość, aby oszacować długość. Dla PLA o średnicy 1,75 mm i gęstości 1,24 g/cm³ porcja 300 g to około **100,59 m**. Średnica i gęstość wpływają na wynik w metrach, ale zmierzona masa pozostaje taka sama.

Sprawdź ścieżki w [przeglądarce G-code](../gcode-viewer/) lub wyceń wydruk w [kalkulatorze kosztów druku 3D](../3d-printing-cost-calculator/).
