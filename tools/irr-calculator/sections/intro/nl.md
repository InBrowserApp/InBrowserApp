## Interne-opbrengstvoet berekenen

Voer de begininvestering als positief bedrag in. De calculator behandelt deze als een uitgaande kasstroom op tijdstip nul. Plak de daaropvolgende netto kasstromen op volgorde, één bedrag per regel, in dezelfde valuta. Gebruik een minteken voor een extra uitgave en `0` voor een periode zonder betaling. Door een nul te verwijderen komen latere betalingen eerder en verandert het rendement.

Elke regel staat voor het einde van een even lange periode. Jaarlijkse betalingen geven een jaarlijkse IRR; maandelijkse betalingen een maandelijkse IRR. Gebruik `(1 + r)^12 − 1` om een maandrendement te annualiseren, waarbij r het maandrendement als decimaal getal is. Gebruik bij onregelmatige datums de IR.SCHEMA-functie van een spreadsheet.

## IRR-formule en voorbeeld

De IRR is de disconteringsvoet waarbij de netto contante waarde nul is. Bij een investering van 1.000 gevolgd door jaarlijkse ontvangsten van 300, 400 en 528 is de jaarlijkse IRR **10%**.

`−1000 + 300 / 1.1 + 400 / 1.1² + 528 / 1.1³ = 0`

De ontvangsten bedragen samen 1.228, met een niet-verdisconteerde winst van 228. Zet in Excel `-1000`, `300`, `400` en `528` in cellen A1 tot en met A4 en gebruik `=IR(A1:A4)`. Een negatief resultaat is mogelijk: 1.000 investeren en na een jaar slechts 900 ontvangen geeft −10%.

## Wanneer is de IRR uniek?

Deze calculator accepteert één tekenwisseling van uitgaven naar ontvangsten en negeert nullen. Verdere wisselingen kunnen meer dan één IRR opleveren. De kasstromen `-100, 230, -132` hebben bijvoorbeeld twee rendementen: 10% en 20%. Gebruik de [NCW-calculator](/nl/tools/npv-calculator/) om projecten bij een gekozen disconteringsvoet te vergelijken, vooral bij verschillende groottes.

Heb je alleen begin- en eindwaarden zonder tussentijdse betalingen, probeer dan de [CAGR-calculator](/nl/tools/cagr-calculator/).
