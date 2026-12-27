## Porównaj średnią próby z wartością docelową

Test t dla jednej próby sprawdza, czy średnia populacji różni się od podanej wartości, gdy odchylenie standardowe populacji jest nieznane. Wklej obserwacje lub podaj liczebność, średnią i odchylenie standardowe próby. Użyj odchylenia standardowego obliczonego z `n − 1` w mianowniku wariancji. Wszystkie obliczenia odbywają się w przeglądarce.

Załóżmy, że zespół dostaw chce sprawdzić cel 30 minut. Osiem czasów dostawy w minutach to `29 30 31 32 32 33 34 35`. Ich średnia wynosi 32, a odchylenie standardowe próby 2. Różnica wynosi **2 minuty**. Przy 7 stopniach swobody statystyka t wynosi około 2.828, a dwustronna wartość p około 0.0255. Dwustronny 95% przedział ufności dla średniej populacji wynosi około 30.33–33.67 minut.

## Test jednostronny czy dwustronny?

Wybierz hipotezę alternatywną przed zapoznaniem się z danymi. Użyj testu dwustronnego, jeśli różnica w obu kierunkach ma znaczenie. Jeśli pierwotne pytanie dotyczyło tego, czy średnia przekracza 30 minut, wartość p dla górnego ogona wynosi około 0.0127. Test średniej poniżej 30 daje około 0.9873. Zmiana hipotezy alternatywnej zmienia wartość p. Wyświetlany przedział zawsze uwzględnia oba ogony.

Błąd standardowy wynosi `s / √n`. Podziel średnią próby pomniejszoną o wartość docelową przez ten błąd standardowy, aby otrzymać t. Przy założeniu hipotezy zerowej i założeń testu wartość p określa, jak często wystąpiłaby statystyka co najmniej tak skrajna w wybranym kierunku. Duża wartość p nie dowodzi równości.

## Kiedy użyć innego testu

Obserwacje powinny być niezależne. Przy małych próbach sprawdź silną asymetrię i wartości odstające oraz użyj testu tylko wtedy, gdy rozkład populacji jest w przybliżeniu normalny. Dla dwóch niezależnych grup użyj [testu t Welcha](../two-sample-t-test-calculator/). Dla dwóch pomiarów tych samych jednostek użyj [testu t dla prób zależnych](../paired-t-test-calculator/). Aby oszacować średnią bez testowania wartości docelowej, użyj [kalkulatora przedziału ufności](../confidence-interval-calculator/).
