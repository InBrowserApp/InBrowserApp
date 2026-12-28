## Ile impulsów kroku przesuwa oś o 1 mm?

Użyj liczby pełnych kroków silnika, ustawienia mikrokroków sterownika i odległości, jaką wózek pokonuje podczas jednego obrotu silnika. Podziel liczbę impulsów na obrót przez tę odległość, aby uzyskać **liczbę kroków na milimetr**.

Silnik 1,8° wykonuje `360 / 1.8 = 200` pełnych kroków na obrót. Przy podziale 1/16 kontroler wysyła `200 × 16 = 3200` impulsów na obrót. Użyj podziału ustawionego dla wejścia krokowego sterownika. Wewnętrzna interpolacja do wyższej rozdzielczości nie zmienia liczby tych impulsów.

## Paski zębate i śruby pociągowe

Dla osi z paskiem pomnóż odstęp między zębami paska przez liczbę zębów **koła napędowego**. Przy podziałce 2 mm i 20 zębach jeden obrót przesuwa pasek o 40 mm. Ustawienie wynosi `3200 / 40 = 80` kroków/mm. Jeden impuls odpowiada nominalnemu przesuwowi 0,0125 mm, czyli 12,5 µm.

Dla osi ze śrubą wpisz bezpośrednio **posuw na obrót**, jeśli podano go w specyfikacji. W przeciwnym razie pomnóż podziałkę gwintu przez liczbę jego początków. Podziałka to odległość osiowa między sąsiednimi zwojami. Policz początki niezależnych zwojów na końcu śruby. Podziałka 2 mm i cztery początki dają `2 × 4 = 8 mm` na obrót oraz `3200 / 8 = 400` kroków/mm. Przyjęcie 2 mm jako posuwu dałoby ustawienie czterokrotnie za wysokie.

## Którą wartość wpisać do kontrolera?

Marlin i GRBL używają liczby kroków na milimetr dla osi liniowych. Klipper używa wartości `rotation_distance` w milimetrach, a liczbę kroków silnika i mikrokroki konfiguruje się osobno. W powyższych przykładach odległość ta wynosi 40 dla paska i 8 dla śruby. Zmiana ustawienia mikrokroków zmienia liczbę impulsów, ale nie zmienia mechanicznego przesuwu na obrót.

Obliczenia zakładają bezpośrednie połączenie z kołem lub śrubą oraz ruch wózka o jedną jednostkę na jednostkę ruchu paska lub nakrętki. Przekładnie redukcyjne i układy z ruchomymi kołami wymagają uwzględnienia rzeczywistych przełożeń. Luz, ugięcia i obciążenie silnika mogą ograniczać dokładność pozycjonowania. Sprawdź ustawienie krótkim, powolnym ruchem, pozostawiając osi miejsce na przesunięcie. Do pomiaru podawania filamentu użyj [kalkulatora kalibracji ekstrudera](/pl/tools/extruder-calibration-calculator/).
