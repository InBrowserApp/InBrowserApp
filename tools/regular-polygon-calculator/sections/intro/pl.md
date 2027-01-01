## Jak obliczyć wymiary wielokąta foremnego?

Wielokąt foremny ma wszystkie boki równej długości i wszystkie kąty wewnętrzne równej miary. Podaj liczbę boków i wybierz znany wymiar. Jeśli pole jest podane w centymetrach kwadratowych, jako jednostkę długości wybierz cm. Dla nieregularnego obszaru na mapie użyj [kalkulatora pola i obwodu wielokąta](/pl/tools/polygon-area-perimeter-calculator/).

## Który promień wybrać?

Apotema **r** to promień okręgu wpisanego. Biegnie od środka wielokąta do środka boku i jest do niego prostopadła. Promień okręgu opisanego **R** sięga od środka do wierzchołka. Jeśli wszystkie wierzchołki leżą na jednym okręgu, jako **R** podaj [promień tego okręgu](/pl/tools/circle-calculator/).

Przy parzystej liczbie boków odległość między przeciwległymi bokami wynosi **2r**, a między przeciwległymi wierzchołkami **2R**. Przy nieparzystej liczbie boków naprzeciw każdego wierzchołka leży bok. Odległość od wierzchołka przez środek wielokąta do przeciwległego boku wynosi **R + r**.

## Pole i obwód na podstawie długości boku

Połącz środek ze wszystkimi wierzchołkami, aby otrzymać **n** przystających trójkątów. Dla boku o długości **s** obwód wynosi `P = n × s`, a całkowite pole `A = P × r / 2`. Podziel jeden trójkąt na pół wzdłuż wysokości opuszczonej na bok s. Otrzymasz `r = s / (2 tan(180° / n))` oraz `R = s / (2 sin(180° / n))`.

Sześciokąt foremny o boku 10 cm ma obwód 60 cm. Apotema ma około 8,66 cm, a promień okręgu opisanego wynosi 10 cm. Pole to około 259,81 cm².

## Jaki kąt ustawić na ukośnicy do płaskiej ramy?

W każdym wierzchołku kierunek zmienia się o `360° / n`. Odejmij ten kąt zewnętrzny od 180°, aby uzyskać kąt wewnętrzny. Jeśli oba elementy mają być przycięte pod takim samym kątem, podziel kąt zewnętrzny na pół. Wynik to kąt obrotu stołu ukośnicy względem położenia do cięcia prostopadłego. W sześciokącie foremnym kąt wewnętrzny wynosi 120°, a zewnętrzny 60°. Dla każdego końca listwy ustaw 30°. Sprawdź zakres regulacji ukośnicy i wypróbuj połączenie na ścinkach przed przycięciem listew ramy.
