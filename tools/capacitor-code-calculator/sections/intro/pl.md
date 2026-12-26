## Jak odczytać trzycyfrowy kod kondensatora

W wielu kondensatorach ceramicznych i foliowych pierwsze dwie cyfry są cyframi znaczącymi. Trzecia określa mnożnik dla wartości w pikofaradach (pF). Jeśli ostatnia cyfra wynosi od 0 do 7, pomnóż przez dziesięć podniesione do jej potęgi. Na przykład **104** oznacza `10 × 10⁴ pF = 100 000 pF = 100 nF = 0,1 µF`. Zero na końcu oznacza mnożenie przez jeden, więc **100** to `10 pF`.

W tym systemie dwie cyfry oznaczają mnożniki ułamkowe: **8** to `× 0,01`, a **9** to `× 0,1`. Zatem **478** oznacza `0,47 pF`, a **479** oznacza `4,7 pF`. Inne systemy oznaczeń sprawdź w karcie katalogowej producenta.

## Co oznacza litera w kodzie 473J?

Trzy cyfry dają `47 × 1000 pF`, czyli **47 nF**. Litera J oznacza tolerancję `±5%`. Pięć procent z `47 nF` to `2,35 nF`, więc określony zakres wynosi od `44,65` do `49,35 nF`. K oznacza `±10%`, M oznacza `±20%`, a Z oznacza od `−20%` do `+80%`.

Sam kod bez litery podaje tylko wartość nominalną. Nie określa napięcia znamionowego, polaryzacji ani dielektryka. Sprawdź je osobno przed wyborem zamiennika.

## Znajdź kod na podstawie pojemności

Podaj jednostkę wraz z liczbą. Wpisz `0,1 µF` lub `100 nF`, aby otrzymać **104**. Zamiast µF możesz wpisać uF. Jeden mikrofarad to `1000 nF` lub `1 000 000 pF`. Wartość taka jak `123 nF` nie ma dokładnego kodu w tym formacie dwóch cyfr znaczących. Kalkulator nie zaokrągli jej do innego elementu.

Użyj [kalkulatora stałej czasowej RC](../rc-time-constant-calculator/), aby sprawdzić wpływ pojemności na czas ładowania. W przypadku rezystora chipowego użyj [kalkulatora kodów rezystorów SMD](../smd-resistor-code-calculator/), który odczytuje oznaczenia w omach.
