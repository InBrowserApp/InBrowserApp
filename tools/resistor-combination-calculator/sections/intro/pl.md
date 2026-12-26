## Jak uzyskać 250 Ω ze standardowych rezystorów?

Załóżmy, że układ wymaga 250 Ω, a masz zestaw E24. Wpisz `250`, wybierz Ω i E24. Najbliższy pojedynczy rezystor to **240 Ω**, czyli o 4% mniej od wartości docelowej. Dwa standardowe elementy mogą dać 250 Ω w obu układach.

- **Szeregowo:** połącz 120 Ω i 130 Ω jeden za drugim. Ich rezystancje sumują się do 250 Ω.
- **Równolegle:** podłącz 300 Ω i 1,5 kΩ do tych samych dwóch punktów. Pomnóż rezystancje i podziel przez ich sumę: `300 × 1500 ÷ (300 + 1500) = 250` Ω.

Kalkulator znajduje najmniejszą bezwzględną różnicę dla każdego układu. Można użyć dwóch jednakowych elementów. Przy remisie wybiera parę o mniejszej różnicy wartości. Prądy i spadki napięcia sprawdzisz w [laboratorium obwodów prądu stałego](/pl/tools/dc-circuit-lab/).

## Który szereg rezystorów wybrać?

Wybierz szereg odpowiadający posiadanym elementom. E6, E12, E24 i E96 zawierają odpowiednio 6, 12, 24 i 96 wartości preferowanych na dekadę. Na przykład E12 obejmuje 4,7 Ω, 47 Ω i 470 Ω. Wyszukiwanie obejmuje standardowe wartości nominalne od 1 Ω do 10 MΩ. Element rozpoznasz po [kodzie barwnym](/pl/tools/resistor-color-code-calculator/) lub [oznaczeniu SMD](/pl/tools/smd-resistor-code-calculator/).

## Co oznacza błąd procentowy?

Odejmij wartość docelową od rezystancji zastępczej, podziel przez wartość docelową i pomnóż przez 100. Błąd ujemny oznacza wynik zbyt niski, a dodatni — zbyt wysoki.

Wynik 0% oznacza dokładne dopasowanie wartości nominalnych. Rzeczywista rezystancja zależy od tolerancji produkcyjnej i temperatury. Przed wyborem elementów sprawdź wymaganą tolerancję oraz moc wydzielaną w każdym rezystorze.
