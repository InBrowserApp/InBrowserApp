## Czy przepływ jest laminarny czy turbulentny?

Dla całkowicie wypełnionej okrągłej rury wpisz średnią prędkość w przekroju i średnicę wewnętrzną. Woda w 20 °C płynąca z prędkością 1 m/s przez rurę 25 mm ma liczbę Reynoldsa około 24 900. Wskazuje to przepływ turbulentny. Jeśli znasz objętość na minutę, użyj najpierw [kalkulatora przepływu w rurze](../pipe-flow-rate-calculator/), aby znaleźć prędkość.

Dla płynu newtonowskiego w prostej okrągłej rurze przepływ jest zwykle laminarny poniżej 2300 i turbulentny powyżej 4000. Kalkulator zalicza obie granice do zakresu przejściowego. Chropowatość, warunki wlotowe i zaburzenia mogą przesunąć przejście. Dla innych kształtów wybierz odpowiednią długość, na przykład cięciwę skrzydła. Granice dla rur nie mają tam zastosowania.

## Wzór na liczbę Reynoldsa

Liczba Reynoldsa porównuje siły bezwładności i lepkości i nie ma jednostki. Pomnóż prędkość `v` przez długość charakterystyczną `L` i podziel przez lepkość kinematyczną `ν`.

`Re = vL / ν = ρvL / μ`

Jeśli masz lepkość dynamiczną `μ`, wpisz także gęstość `ρ`. Kalkulator używa `ν = μ / ρ`. Jeden centypuaz (cP) to jedna milipaskalosekunda. Jeden centystokes (cSt) to jeden milimetr kwadratowy na sekundę.

## Której lepkości użyć?

Ustawienia używają przybliżonej lepkości kinematycznej w 20 °C wynoszącej 1,004 cSt dla wody i 15,1 cSt dla powietrza przy jednej atmosferze. W innych warunkach użyj właściwości przy rzeczywistej temperaturze i ciśnieniu pracy. [Kalkulator gęstości](../density-calculator/) pomoże, jeśli znasz masę i objętość.
