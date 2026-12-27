## Jaką długość powinien mieć tunel bass-reflex?

Dla **50 L** netto, strojenia na **35 Hz** i jednej okrągłej rury o **średnicy wewnętrznej 10 cm** długość wynosi około **31,15 cm (12,26 cala)**. Jeden koniec licuje z przednią płytą, drugi jest wolny w obudowie. Uwzględnij grubość płyty, jeśli otwór stanowi część tunelu.

Podaj objętość netto, średnicę wewnętrzną i liczbę identycznych tuneli. Wynik dotyczy **każdego tunelu**. Aby sprawdzić gotową obudowę, wybierz **Częstotliwość strojenia** i wpisz zmierzoną długość jednej rury.

## Objętość netto i pole przekroju

Oblicz [objętość pustej obudowy](../volume-calculator/) z wymiarów wewnętrznych. Odejmij objętość głośnika, wzmocnień i części rur wewnątrz obudowy wraz z powietrzem w tych odcinkach. Jeśli nowa długość zmieni zajmowaną przestrzeń, popraw objętość netto i powtórz obliczenia.

Dwie jednakowe rury podwajają pole przekroju. Przy tej samej objętości netto i częstotliwości strojenia muszą być dłuższe. Sprawdź, czy się zmieszczą i czy przy wlotach jest miejsce na przepływ powietrza.

## Wzór i korekta końców

Dla obudowy bass-reflex stosuje się przybliżenie modelu Helmholtza `L = 23562.5 × N × D² / (V × f²) − k × D`. `L` i `D` to długość fizyczna i średnica wewnętrzna w cm, `V` to objętość netto w litrach, `f` to częstotliwość strojenia w Hz, a `N` to liczba tuneli. Łączne pole przekroju wynosi `N × π × D² / 4`.

Powietrze tuż przy wylotach też drga. `k × D` uwzględnia tę dodatkową długość akustyczną. Przyjmij `k = 0.732` dla jednego końca na równi z szeroką płytą i drugiego wolnego, `0.614` dla dwóch wolnych lub `0.850` dla dwóch w płycie. Chodzi o płaską powierzchnię wokół otworu, a nie o wyprofilowany wylot.

Model pomija porty szczelinowe, duże rozszerzenia, pobliskie ścianki i prędkość powietrza. Zmierz strojenie przed trwałym montażem. Przy okablowaniu pomoże [kalkulator podłączenia subwooferów](../subwoofer-wiring-calculator/).
