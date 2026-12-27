## Jak bardzo różnią się grupy?

d Cohena wyraża różnicę dwóch średnich w jednostkach odchylenia standardowego. Służy do porównania niezależnych grup mierzonych na tej samej skali, na przykład dwóch klas piszących ten sam egzamin. Wprowadź liczebność, średnią i odchylenie standardowe próby dla każdej grupy. Jeśli publikacja podaje błąd standardowy średniej, pomnóż go przez pierwiastek z liczebności próby, aby odzyskać odchylenie standardowe dla prostej próby losowej.

Załóżmy, że 20 uczniów z grupy A uzyskało średnio 85 punktów, a 20 z grupy B — 80. Odchylenie standardowe w obu próbach wynosi 10 punktów. Różnica pięciu punktów daje `d = (85 − 80) / 10 = 0.5`, a g Hedgesa wynosi około 0.4901. Zamiana grup odwraca oba znaki bez zmiany wartości bezwzględnej. Dodatni efekt nie musi być pożądany, gdy niższe wyniki są lepsze.

## Jak oblicza się d Cohena i g Hedgesa

Połączone odchylenie standardowe to pierwiastek ze średniej ważonej wariancji prób. Wagą każdej grupy jest jej liczebność pomniejszona o jeden. Kalkulator dzieli różnicę średniej A i średniej B przez połączone odchylenie standardowe. Jeśli w obu grupach nie ma zmienności, brakuje skali, przez którą można podzielić różnicę.

d Cohena ma tendencję do zawyżania wielkości efektu w populacji przy małych próbach. g Hedgesa mnoży d przez współczynnik korekcyjny `J(ν) = Γ(ν/2) / (√(ν/2) × Γ((ν−1)/2))`, gdzie Γ to funkcja gamma, a `ν = nA + nB − 2`. Wraz ze wzrostem prób oba oszacowania zbliżają się do siebie.

## Wybór właściwego porównania

Połączoną skalę łatwiej interpretować, gdy zmienność populacji jest podobna. Oceń efekt w odniesieniu do różnic istotnych w Twojej dziedzinie. Sama wielkość efektu nie dowodzi istotności statystycznej. Użyj [testu t Welcha](../two-sample-t-test-calculator/), aby uzyskać przedział ufności i sprawdzić różnicę średnich.

Dla surowych obserwacji najpierw oblicz [odchylenie standardowe próby](../standard-deviation-percentile-calculator/) dla każdej grupy. W przypadku wyników tych samych osób przed i po interwencji użyj [testu t dla prób zależnych](../paired-t-test-calculator/), aby ocenić zmiany.
