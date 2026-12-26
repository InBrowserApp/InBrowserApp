## Så hittar du låneräntan utifrån månadsbetalningen

En säljare kan ange en månadsbetalning utan att visa räntan. Ange det finansierade beloppet efter eventuell kontantinsats, den del av varje betalning som täcker amortering och ränta samt antalet betalningar. För fyra år anger du 48 månader.

Om du till exempel lånar 8 000 och betalar 200 i månaden i 48 månader betalar du tillbaka 9 600, varav 1 600 i ränta. Den beräknade månadsräntan är 0,7701 %, den nominella årsräntan 9,2418 % och den effektiva årsräntan 9,6435 %. Om du delar den totala räntan med det ursprungliga lånet och sedan med fyra får du bara 5 %, eftersom beräkningen bortser från att skulden minskar.

## Så fungerar kalkylatorn

Kalkylatorn hittar månadsräntan `r` som gör att nuvärdet av alla betalningar är lika med lånebeloppet. För en betalning `M` och `n` månader är ekvationen `P = M × (1 − (1 + r)^(-n)) / r`, där `P` är lånebeloppet. När betalningarna tillsammans är exakt lika med lånebeloppet är räntan noll.

Den nominella årsräntan är `12 × r`. Den effektiva årsräntan är `(1 + r)^12 − 1` och inkluderar månatlig ränta på ränta. I exemplet ovan ger den engelska kalkylbladsformeln `=RATE(48,-200,8000)` månadsräntan.

## Varför kan långivaren visa en annan ränta?

Beräkningen förutsätter fast ränta och lika stora månadsbetalningar med början en månad efter att lånet tas. Avrundning av en betalning till närmaste öre kan ändra resultatet något. En större slutbetalning, en första betalning direkt eller ett betalningsuppehåll ändrar beräkningen. Om betalningarna totalt är mindre än lånebeloppet passar ingen ränta som är noll eller högre för betalningsplanen.

Den effektiva ränta som långivaren anger kan innehålla ytterligare lånekostnader enligt lokala regler. Använd [lånejämförelsen](../loan-comparison-calculator/) för att jämföra inledande avgifter eller [amorteringskalkylatorn](../loan-amortization-calculator/) för att se hur skulden minskar varje månad.
