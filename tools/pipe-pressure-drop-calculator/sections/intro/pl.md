## Ile ciśnienia traci rura?

Wpisz znane objętościowe natężenie przepływu, rzeczywistą średnicę wewnętrzną i długość prostego odcinka. Chropowatość bezwzględną podaj w jednostkach długości. Nominalny rozmiar rury może różnić się od średnicy wewnętrznej, a korozja i osady zwiększają chropowatość starej rury. Dla hydraulicznie gładkiej ściany wpisz zero.

Na przykład 60 l/min wody w 20 °C przez 10 m rury o średnicy wewnętrznej 25 mm i chropowatości 0,0015 mm daje średnią prędkość około 2,04 m/s. Spadek ciśnienia wynosi **17,43 kPa**, co odpowiada **1,78 m** słupa wody. Podwojenie długości podwaja stratę przy tym samym przepływie.

## Równanie Darcy’ego–Weisbacha

Podziel natężenie przepływu przez pole przekroju, aby uzyskać prędkość v. Spadek ciśnienia w paskalach to `Δp = f × (L/D) × ρv²/2`, gdzie długość L i średnica D są w metrach, gęstość ρ w kg/m³, a prędkość w m/s. Podziel przez ρ i 9,80665 m/s², aby uzyskać stratę wysokości ciśnienia w metrach płynącej cieczy.

[Liczba Reynoldsa](/pl/tools/reynolds-number-calculator/) to `Re = ρvD/μ`. Przelicz lepkość dynamiczną μ z mPa·s na Pa·s, dzieląc przez 1 000. Przykład wody używa 998,2 kg/m³ i 1,002 mPa·s. Dla innych cieczy lub temperatur zmień obie właściwości.

- Poniżej 2 300 współczynnik tarcia Darcy’ego to `64/Re`.
- Od 2 300 do 4 000 włącznie zaburzenia mogą zmieniać reżim, więc kalkulator nie podaje oszacowania strat.
- Powyżej 4 000 kalkulator rozwiązuje równanie Colebrooka z Re i stosunku chropowatości do średnicy. Współczynnik Darcy’ego jest cztery razy większy od współczynnika Fanninga.

## Czy obejmuje kolana lub zmiany wysokości?

Oszacowanie dotyczy ustalonego, w pełni rozwiniętego przepływu cieczy newtonowskiej w pełnej okrągłej rurze o stałej średnicy. Kalkulator ogranicza chropowatość względną do 5%. Straty zaworów i kształtek dodaj osobno. Wysokość uwzględnij za pomocą [kalkulatora ciśnienia hydrostatycznego](/pl/tools/hydrostatic-pressure-calculator/). Jeśli znasz prędkość zamiast przepływu, użyj [kalkulatora przepływu w rurze](/pl/tools/pipe-flow-rate-calculator/).
