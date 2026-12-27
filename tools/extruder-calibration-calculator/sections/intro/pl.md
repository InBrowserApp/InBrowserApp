## Jak zmierzyć podawanie filamentu

Po wymianie koła napędowego lub ekstrudera sprawdź, ile filamentu drukarka wciąga po zadaniu znanej długości. Odczytaj obecne E-steps na mm w Marlin lub `rotation_distance` w konfiguracji ekstrudera Klipper. Podczas testu nie zmieniaj przełożenia ani ustawień mikrokroków.

Postępuj zgodnie z procedurą drukarki dotyczącą powolnego podawania filamentu. Zaznacz filament wystarczająco daleko od wejścia ekstrudera, aby znacznik pozostał widoczny. Zmierz odległość od wejścia do znacznika przed podaniem i po nim. Jeśli znasz już przesuniętą długość, wybierz rzeczywistą długość. Mierz filament wchodzący, a nie nitkę wychodzącą z dyszy.

Na przykład zadaj 100 mm. Jeśli odległość do znacznika zmieni się ze 120 mm na 24 mm, rzeczywisty posuw wynosi `120 − 24 = 96 mm`. To o 4 mm, czyli 4%, mniej niż zadano.

## Dlaczego korekty Marlin i Klipper są przeciwne

- **Marlin** przechowuje liczbę kroków potrzebną do przesunięcia o milimetr. Pomnóż obecną wartość przez zadany posuw i podziel przez rzeczywisty. W tym przykładzie to `93 × 100 / 96 = 96.875` kroku na mm.
- **Klipper** używa przesuwu na obrót. Pomnóż obecną wartość przez rzeczywisty posuw i podziel przez zadany. Tutaj `22.68 × 96 / 100 = 21.7728`. Po zaokrągleniu do trzech miejsc nowa wartość wynosi `21.773`.

Kalkulator kopiuje tylko liczbę z kropką dziesiętną i nie łączy się z drukarką. Zastosuj ustawienie zgodnie z dokumentacją firmware i powtórz test. Zobacz [przewodnik Klippera po odległości obrotu](https://www.klipper3d.org/Rotation_Distance.html).

## Kiedy powtórzyć pomiar

Jeśli odczyty różnią się między próbami, przed zmianą kalibracji sprawdź poślizg kół, opór szpuli lub częściowe zatkanie. Nawet równy posuw może dawać słabe wydruki, jeśli mnożnik przepływu w slicerze jest błędny albo hotend nie topi filamentu dostatecznie szybko. Sprawdź osobno [przepływ objętościowy](/pl/tools/3d-printing-flow-rate-calculator/). Aby zaplanować kolejny wydruk, [oszacuj filament pozostały na szpuli](/pl/tools/remaining-filament-calculator/).
