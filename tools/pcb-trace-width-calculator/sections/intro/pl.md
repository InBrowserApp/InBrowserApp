## Wybór szerokości ścieżki PCB

Wprowadź prąd ciągły, grubość miedzi i dopuszczalny przyrost temperatury. Porównaj warstwy zewnętrzne i wewnętrzne przed trasowaniem zasilania. Aby sprawdzić istniejącą ścieżkę, wybierz **Oblicz prąd** i podaj jej najmniejszą szerokość w milimetrach lub milach. Jeden mil to 0,001 cala lub 0,0254 mm.

Odejmij temperaturę otoczenia od docelowej temperatury ścieżki. Przy temperaturze płytki 40 °C i docelowej temperaturze ścieżki 50 °C wpisz 10 °C. Masa miedzi jest podawana w uncjach na stopę kwadratową. Ustawienia przyjmują 35 µm na oz/ft². Wybierz własną grubość, jeśli producent podaje inną wartość końcową.

## Przykład dla ścieżki 2 A

Dla miedzi 35 µm i przyrostu 10 °C szacowana szerokość wynosi **0,78144 mm** na warstwie zewnętrznej i **2,0329 mm** na wewnętrznej. Model zakłada, że ścieżki powierzchniowe łatwiej oddają ciepło. Zaokrąglij szerokość w górę do praktycznej siatki trasowania i sprawdź najwęższe odcinki w [przeglądarce Gerber](../gerber-viewer/).

## Wzór i ograniczenia

Konwencjonalne dopasowanie krzywej IPC-2221 to `I = k × ΔT^0.44 × A^0.725`. Prąd I jest w amperach, ΔT w stopniach Celsjusza, a A jest polem przekroju miedzi w milach kwadratowych. Współczynnik k wynosi 0,048 dla warstw zewnętrznych i 0,024 dla wewnętrznych. Aby znaleźć szerokość, oblicz pole i podziel je przez grubość miedzi w milach.

Kalkulator oznacza ekstrapolację poza szerokość 400 mil, prąd 35 A na zewnątrz lub 17,5 A wewnątrz, przyrost 10–100 °C lub grubość miedzi 0,5–3 oz/ft². Nawet w tych zakresach pobliskie płaszczyzny, przepływ powietrza, przelotki i konstrukcja płytki mogą zmienić temperaturę. Krytyczne projekty sprawdź według IPC-2152 i przetestuj rzeczywistą płytkę.

Ten szacunek cieplny nie określa dopuszczalnego spadku napięcia. Długie ścieżki mogą wymagać więcej miedzi. Użyj [prawa Ohma](../ohms-law-calculator/), aby sprawdzić spadek dla znanej rezystancji ścieżki.
