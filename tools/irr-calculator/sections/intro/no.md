## Beregn internrenten

Skriv inn startinvesteringen som et positivt beløp. Kalkulatoren behandler den som en utbetaling ved tidspunkt null. Lim inn påfølgende netto kontantstrømmer i rekkefølge, ett beløp per linje, i samme valuta. Bruk minustegn for en ekstra utbetaling og `0` for en periode uten betaling. Hvis du sletter en null, flyttes senere betalinger tidligere og avkastningen endres.

Hver linje representerer slutten på en like lang periode. Årlige betalinger gir årlig IRR; månedlige betalinger gir månedlig IRR. For å omregne en månedlig rente til årsrente bruker du `(1 + r)^12 − 1`, der r er månedsrenten som desimaltall. For uregelmessige datoer bruker du XIRR-funksjonen i et regneark.

## IRR-formel og eksempel

IRR er diskonteringsrenten som gir netto nåverdi lik null. For en investering på 1 000 fulgt av årlige innbetalinger på 300, 400 og 528 er årlig IRR **10%**.

`−1000 + 300 / 1.1 + 400 / 1.1² + 528 / 1.1³ = 0`

Innbetalingene utgjør totalt 1 228, med en udiskontert gevinst på 228. I Excel setter du `-1000`, `300`, `400` og `528` i cellene A1 til A4 og bruker `=IRR(A1:A4)`. Resultatet kan være negativt. En investering på 1 000 og bare 900 tilbake etter ett år gir −10%.

## Når er internrenten entydig?

Kalkulatoren godtar ett fortegnsskifte, fra utbetalinger til innbetalinger, og ignorerer nuller. Flere skifter kan gi mer enn én IRR. Kontantstrømmene `-100, 230, -132` har for eksempel to renter: 10% og 20%. Bruk [nåverdikalkulatoren](/no/tools/npv-calculator/) til å sammenligne prosjekter ved en valgt diskonteringsrente, særlig når størrelsene er ulike.

Hvis du bare har start- og sluttverdi uten mellomliggende betalinger, kan du prøve [CAGR-kalkulatoren](/no/tools/cagr-calculator/).
