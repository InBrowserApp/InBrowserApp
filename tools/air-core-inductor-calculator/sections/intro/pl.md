## Jak zmierzyć cewkę powietrzną

Użyj cylindrycznej cewki bez rdzenia magnetycznego z jedną warstwą równomiernie rozmieszczonych zwojów. Średnią średnicę **D** zmierz między środkami przekrojów drutu po przeciwnych stronach cewki. Jeśli drut o średnicy 1 mm wraz z izolacją ściśle przylega do karkasu o średnicy 24,4 mm, średnia średnica wynosi **25,4 mm**. Długość uzwojenia **ℓ** mierzy się wzdłuż osi cewki, bez wyprowadzeń. Nie należy jej mylić z całkowitą długością nawiniętego drutu.

Wybierz wspólną jednostkę długości dla obu wymiarów. Dla gotowej cewki wybierz „Indukcyjność” i policz pełne zwoje. Jeśli projektujesz cewkę, wybierz „Liczba zwojów” i wpisz docelową indukcyjność w nH, µH lub mH.

## Wzór Wheelera dla cewki jednowarstwowej

Gdy średni promień `r = D / 2` i długość uzwojenia `ℓ` są podane w calach, przybliżoną indukcyjność w mikrohenrach wyznacza wzór `L = r² × N² / (9r + 10ℓ)`. Kalkulator przelicza wymiary metryczne, przyjmując 25,4 mm na cal.

Dla cewki o średnicy 1 cala i długości 1 cala z 20 zwojami otrzymujemy `L = 0.5² × 20² / (9 × 0.5 + 10 × 1)`, czyli około **6,90 µH**. Podwojenie liczby zwojów przy tej samej średnicy i długości zwiększa obliczoną indukcyjność czterokrotnie.

## Ile zwojów potrzeba do uzyskania 10 µH?

Po wyznaczeniu N ze wzoru dla tych samych wymiarów otrzymujemy około **24,08 zwoju**. Przy stałej długości uzwojenia 24 zwoje dają około 9,93 µH, a 25 zwojów około 10,78 µH. Dopasuj odstępy między zwojami, aby zachować długość uzwojenia. Jeśli drut się nie mieści, zmień wymiary i powtórz obliczenia. [Konwerter rozmiarów przewodów AWG](/pl/tools/awg-wire-size-converter/) podaje średnice drutu bez izolacji. Zostaw dodatkowe miejsce na izolację.

## Kiedy zmierzyć rzeczywistą indukcyjność?

Przybliżenie sprawdza się najlepiej, gdy długość uzwojenia przekracza 0,4 średnicy cewki. Bardzo mała liczba zwojów, duże odstępy, metal w pobliżu i pojemność pasożytnicza mogą wpływać na wynik. Rdzenie ferrytowe, uzwojenia wielowarstwowe i płaskie spirale wymagają innych modeli. Przy strojeniu obwodu zmierz indukcyjność gotowej cewki miernikiem i wpisz wynik do [kalkulatora częstotliwości rezonansowej LC](/pl/tools/lc-resonant-frequency-calculator/).
