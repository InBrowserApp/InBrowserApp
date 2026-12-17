## Slik beregner du netto nåverdi

Skriv inn det du betaler i dag, som et positivt investeringsbeløp. Oppgi 0 hvis du ikke betaler noe på forhånd. Lim inn netto kontantstrømmer i kronologisk rekkefølge, én per linje. Periodene er like lange, og hver inn- eller utbetaling skjer ved slutten av perioden. Bruk minustegn for utbetalinger og en egen linje med `0` for hver periode uten kontantstrøm. Bruk samme valuta hele veien.

Kalkulasjonsrenten må passe til perioden. Bruk årsrente for årlige kontantstrømmer og månedsrente for månedlige kontantstrømmer. Hvis hver linje tilsvarer ett år, skriver du `10` for 10 % årsrente.

## Formel og eksempel på netto nåverdi (NPV)

Del hver fremtidige kontantstrøm på `(1 + r)^t`, der `r` er kalkulasjonsrenten som desimaltall og `t` er periodenummeret. Legg sammen nåverdiene og trekk fra investeringsbeløpet. Beløpet i periode 0 diskonteres ikke. Kalkulatoren viser beløp med to desimaler og bruker de uavrundede verdiene til å beregne summen.

En maskin koster 10 000 i dag og gir en netto kontantstrøm på henholdsvis 3 000, 4 200 og 6 800 de neste tre årene. Med 10 % kalkulasjonsrente er disse beløpene verdt 11 307,29 i dag. Når du trekker fra kjøpesummen, får du en netto nåverdi på **1 307,29**. I norsk Excel er formelen `=NNV(10%;3000;4200;6800)-10000`. Trekk fra investeringsbeløpet utenfor NNV-funksjonen.

## Hva betyr resultatet?

En positiv netto nåverdi betyr at de forventede kontantstrømmene er verdt mer i dag enn investeringsbeløpet med den valgte renten. Er netto nåverdi negativ, er de verdt mindre. Prøv en høyere rente eller lavere forventede innbetalinger for å se hvor følsomt resultatet er for endringer i forutsetningene.

Bruk Excel-funksjonen XNNV hvis det er ulik tid mellom betalingene. Med [kalkulatoren for rentes rente](/no/tools/compound-interest-calculator/) kan du anslå hvordan saldoen vokser med faste innskudd.
