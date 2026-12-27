## Ange en lista med punktmassor

Klistra in kolumner från ett kalkylblad utan rubrikraden. Börja varje rad med en positiv massa. Använd `m x` för en linje, `m x y` för ett plan eller `m x y z` för rummet. Antalet kolumner bestämmer dimensionen. Negativa koordinater är tillåtna. Utelämna enhetssymboler och tusentalsavgränsare.

Mät alla positioner från samma origo. Om massorna till exempel anges i kilogram och positionerna i centimeter anges den totala massan i kilogram och centrums koordinater i centimeter. För att ta med en utsträckt del använder du dess eget masscentrum som position.

## Formel för masscentrum och exempel

Varje koordinat är ett [viktat medelvärde](../weighted-average-calculator/) med massan som vikt. För x-koordinaten gäller `x = Σ(mᵢ × xᵢ) / Σmᵢ`. Upprepa beräkningen för y och z när de finns med.

Placera 2 kg vid (0, 0), 1 kg vid (6, 0) och 3 kg vid (0, 4). Den totala massan är 6 kg. x-koordinaten är `(2 × 0 + 1 × 6 + 3 × 0) / 6 = 1`. y-koordinaten är `(2 × 0 + 1 × 0 + 3 × 4) / 6 = 2`. Centrum ligger vid **(1, 2)**, trots att ingen massa finns där.

## Är tyngdpunkten samma sak?

I ett homogent gravitationsfält sammanfaller tyngdpunkten med masscentrum. För två lika stora massor ligger den i [mittpunkten](../distance-and-midpoint-calculator/). För olika stora massor ligger den närmare den tyngre massan.

För att hitta balanspunkten längs en balk anger du varje last och dess position med tecken längs balken. Ta med själva balken om dess massa har betydelse. [Vridmomentsberäknaren](../torque-calculator/) kan hjälpa dig att kontrollera en krafts vridande verkan kring en vridpunkt.
