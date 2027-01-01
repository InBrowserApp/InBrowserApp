## Hoe bereken je het tijdgewogen rendement?

Het tijdgewogen rendement (TWR of TWRR) meet de prestaties van je portefeuille los van stortingen en opnames. Splits de beleggingsperiode bij elke externe kasstroom. Deel voor elke deelperiode de waarde vlak vóór de kasstroom door de beginwaarde. Vermenigvuldig de groeifactoren met elkaar en trek er 1 van af. Dit heet geometrisch koppelen.

Vul de beginwaarde apart in. Plak twee kolommen in chronologische volgorde zonder kopregel of scheidingstekens voor duizendtallen. In de eerste kolom komt de portefeuillewaarde **direct vóór** de storting of opname. In de tweede kolom komt het bedrag. Een positieve storting verhoogt de beginwaarde van de volgende periode. Een negatieve opname verlaagt die waarde. Neem ook de laatste waardering op met een kasstroom van 0 als er aan het einde geen geld in of uit gaat.

## Voorbeeld met een storting en een opname

Begin met **1.000** en voer deze regels in. Gebruik steeds dezelfde valuta.

```text
1100 900
1900 -400
1650 0
```

- De portefeuille stijgt naar 1.100, een rendement van 10%. Na een storting van 900 is de waarde 2.000.
- De waarde daalt naar 1.900, een rendement van −5%. Na een opname van 400 blijft er 1.500 over.
- De eindwaarde is 1.650. Het rendement in de laatste periode is 10%.

Het cumulatieve rendement is `1,10 × 0,95 × 1,10 − 1 = 14,95%`. Je hebt netto 500 gestort. De beleggingswinst in geldeenheden is `1650 − 1000 − (900 − 400) = 150`. De calculator rondt pas af nadat de factoren zijn vermenigvuldigd.

## Welk rendement gebruik je om te vergelijken?

Vergelijk het tijdgewogen rendement met een benchmark over precies dezelfde periode en verwerk kosten en dividend op dezelfde manier. Herbelegd dividend en transacties binnen de rekening zijn intern. Boek een uitkering die de rekening verlaat als opname en tel het bedrag nog mee in de waardering vlak vóór de betaling.

Dit rendement geldt voor de hele periode en is niet omgerekend naar jaarbasis. Ken je alleen de datums en bedragen van de kasstromen en de eindwaarde? Gebruik dan de [XIRR-calculator](/nl/tools/xirr-calculator/) voor het geldgewogen rendement op jaarbasis. Alleen maandoverzichten zijn onvoldoende voor een exacte TWR als er tussen waarderingen geld in of uit gaat. Zonder externe kasstromen kun je met de [CAGR-calculator](/nl/tools/cagr-calculator/) de groei tussen twee waarden omrekenen naar jaarbasis.
