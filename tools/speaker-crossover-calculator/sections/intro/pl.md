## Jak obliczyć elementy pasywnej zwrotnicy dwudrożnej?

Podaj częstotliwość podziału w hercach i impedancję każdego głośnika w omach. Jeśli masz wykresy impedancji, użyj przybliżonej wartości jej modułu w pobliżu częstotliwości podziału. Impedancja znamionowa daje jedynie orientacyjny punkt wyjścia. Rezystancja dla prądu stałego zmierzona multimetrem może się od niej znacznie różnić.

Obie gałęzie podłącz do tego samego wyjścia wzmacniacza. Dwa kółka po lewej stronie każdego schematu to zaciski wejściowe. Prostokąt po prawej przedstawia głośnik jako rezystor. Cewka (L) połączona szeregowo z głośnikiem niskotonowym tłumi wysokie częstotliwości. Kondensator (C) połączony szeregowo z głośnikiem wysokotonowym tłumi niskie częstotliwości. W filtrach drugiego rzędu do każdego głośnika podłącza się dodatkowy element równolegle.

## Który filtr wybrać?

W filtrze pierwszego rzędu poziom spada o 6 dB na oktawę, a w obu filtrach drugiego rzędu o 12 dB na oktawę. Te nachylenia dotyczą zakresu głęboko w paśmie zaporowym. Przy częstotliwości podziału każda gałąź filtru pierwszego rzędu lub filtru Butterwortha drugiego rzędu tłumi sygnał o około 3 dB względem pasma przepustowego. W filtrze Linkwitza–Rileya drugiego rzędu tłumienie wynosi około 6 dB w każdej gałęzi.

Przykładowo dla filtru Butterwortha drugiego rzędu o częstotliwości podziału 2 500 Hz z głośnikiem niskotonowym 8 Ω i wysokotonowym 6 Ω w gałęzi niskotonowej stosuje się **0,7203 mH szeregowo i 5,627 µF równolegle**. W gałęzi wysokotonowej potrzeba **7,503 µF szeregowo i 0,5402 mH równolegle**.

## Wzory i ograniczenia w praktyce

Przy pulsacji `ω = 2πf` i rezystancji obciążenia danej gałęzi `R` dla pierwszego rzędu stosuje się `L = R/ω` dla głośnika niskotonowego i `C = 1/(ωR)` dla wysokotonowego. Dla drugiego rzędu w każdej gałęzi obowiązują wzory `L = R/(ωQ)` oraz `C = Q/(ωR)`. Przyjmij `Q = 1/√2` dla filtru Butterwortha i `Q = 0.5` dla filtru Linkwitza–Rileya. Wyniki otrzymasz w henrach i faradach.

W idealnym filtrze drugiego rzędu różnica faz między wyjściami wynosi 180° przy częstotliwości podziału. W zwrotnicy Linkwitza–Rileya drugiego rzędu przy wyrównaniu czasowym głośników często odwraca się polaryzację jednego z nich. Właściwa polaryzacja zależy od charakterystyki i ustawienia głośników. Sprawdź zalecane minimalne wartości częstotliwości podziału i nachylenia dla głośnika wysokotonowego, parametry znamionowe elementów oraz obciążenie wzmacniacza. Zmierz charakterystykę gotowej kolumny, ponieważ na wynik wpływają impedancja, czułość i rezystancja cewek.

W [kalkulatorze reaktancji](../reactance-calculator/) sprawdzisz element przy wybranej częstotliwości, a w [kalkulatorze SPL głośnika](../speaker-spl-calculator/) oszacujesz poziom ciśnienia akustycznego w miejscu odsłuchu.
