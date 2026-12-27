## Är flödet laminärt eller turbulent?

För ett fullt runt rör anger du medelhastigheten över tvärsnittet och innerdiametern. Vatten vid 20 °C som rör sig med 1 m/s genom ett rör på 25 mm har ett Reynoldstal på cirka 24 900. Det tyder på turbulent flöde. Om du vet volymen per minut, använd först [rörflödeskalkylatorn](../pipe-flow-rate-calculator/) för att hitta hastigheten.

För en Newtonsk fluid i ett rakt runt rör är flödet vanligen laminärt under 2 300 och turbulent över 4 000. Kalkylatorn inkluderar båda gränsvärdena i övergångsområdet. Råhet, inloppsförhållanden och störningar kan förskjuta övergången. För andra former väljer du relevant längd, exempelvis vingens korda. Rörgränserna gäller inte där.

## Formel för Reynoldstal

Reynoldstalet jämför tröghetskrafter och viskösa krafter och saknar enhet. Multiplicera hastighet `v` med karakteristisk längd `L` och dividera med kinematisk viskositet `ν`.

`Re = vL / ν = ρvL / μ`

Om du har dynamisk viskositet `μ`, ange även densitet `ρ`. Kalkylatorn använder `ν = μ / ρ`. En centipoise (cP) motsvarar en millipascalsekund. En centistokes (cSt) motsvarar en kvadratmillimeter per sekund.

## Vilken viskositet ska jag använda?

Förvalen använder ungefärlig kinematisk viskositet vid 20 °C på 1,004 cSt för vatten och 15,1 cSt för luft vid en atmosfär. För andra förhållanden använd egenskaper vid faktisk driftstemperatur och tryck. [Densitetskalkylatorn](../density-calculator/) kan hjälpa om massa och volym är kända.
