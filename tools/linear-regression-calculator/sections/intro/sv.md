## Anpassa en linje till parade värden

Klistra in två kalkylbladskolumner i **X- och Y-data**, med X först och Y sedan. Ange ett par per rad. Skilj värdena åt med ett tabbsteg, ett mellanslag eller semikolon. Utelämna kolumnrubrikerna. X är förklaringsvariabeln och Y är responsvariabeln.

Exemplet använder paren `(1, 3)`, `(2, 5)`, `(3, 7)` och `(4, 8)`. Minsta kvadratmetoden ger linjen `ŷ = 1,7x + 1,5`. Lutningen `1,7` betyder att det beräknade Y-värdet ökar med 1,7 enheter när X ökar med en enhet. Linjen skär Y-axeln vid `1,5`, det beräknade Y-värdet när `X = 0`.

## Tolka regressionslinjen och spridningsdiagrammet

Den vanliga minsta kvadratmetoden väljer den linje som minimerar summan av de kvadrerade vertikala residualerna. En residual är ett observerat Y-värde minus linjens beräknade värde. Spridningsdiagrammet visar observationerna och regressionslinjen inom det observerade X-intervallet. Jämför punkterna med linjen för att se hur nära de ligger.

R² anger hur stor andel av den observerade variationen i Y som förklaras av regressionslinjen med konstantterm. I exemplet är R² ungefär `0,98`. Om alla Y-värden är lika är regressionslinjen horisontell och R² odefinierat. Om alla X-värden är lika går det inte att bestämma en unik regressionslinje av den här formen.

## Förutsäg ett Y-värde

Ange ett **X-värde** för att beräkna motsvarande värde på regressionslinjen. Med `X = 4` ger exemplet det förutsagda Y-värdet `8,3`. Det observerade värdet är `8`, så residualen är `−0,3`. En förutsägelse utanför det observerade X-intervallet är en extrapolering och kan vara mindre tillförlitlig.
