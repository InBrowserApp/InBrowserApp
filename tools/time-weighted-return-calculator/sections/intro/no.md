## Slik beregner du tidsvektet avkastning

Tidsvektet avkastning (TWR eller TWRR) måler hvordan porteføljen utvikler seg uavhengig av innskudd og uttak. Del opp investeringsperioden ved hver ekstern kontantstrøm. For hver delperiode deler du verdien rett før kontantstrømmen på startverdien. Gang vekstfaktorene med hverandre og trekk fra 1. Dette kalles geometrisk sammenkobling.

Oppgi startverdien separat. Lim inn to kolonner i kronologisk rekkefølge uten overskrifter eller tusenskilletegn. Den første kolonnen viser porteføljeverdien **rett før** innskuddet eller uttaket. Den andre viser beløpet. Et innskudd føres som et positivt tall og øker startverdien for neste periode. Et uttak føres som et negativt tall og reduserer den. Ta med sluttverdien og oppgi 0 som kontantstrøm hvis det ikke skjer noen betaling til slutt.

## Eksempel med et innskudd og et uttak

Start med **1 000** og skriv inn disse linjene. Bruk samme valuta hele veien.

```text
1100 900
1900 -400
1650 0
```

- Porteføljen stiger til 1 100, en avkastning på 10 %. Et innskudd på 900 øker verdien til 2 000.
- Verdien faller til 1 900, en avkastning på −5 %. Etter et uttak på 400 står det igjen 1 500.
- Sluttverdien er 1 650. Avkastningen i siste periode er 10 %.

Samlet avkastning er `1,10 × 0,95 × 1,10 − 1 = 14,95 %`. Netto innskudd er 500. Gevinsten målt i penger er `1650 − 1000 − (900 − 400) = 150`. Kalkulatoren ganger sammen faktorene før den runder av.

## Hvilken avkastning bør du sammenligne?

Sammenlign tidsvektet avkastning med en referanseindeks for nøyaktig samme periode. Behandle gebyrer og utbytte likt i begge beregningene. Reinvestert utbytte og handler på kontoen er interne. Før utbetalinger som går ut av kontoen som uttak. Ta med beløpet i verdien rett før utbetaling.

Resultatet gjelder hele perioden og er ikke omregnet til årsbasis. Hvis du bare har datoer og beløp for kontantstrømmene samt sluttverdien, kan du bruke [XIRR-kalkulatoren](/no/tools/xirr-calculator/) til å beregne pengevektet avkastning på årsbasis. Månedsoppgaver alene gir ikke nøyaktig TWR hvis det skjer innskudd eller uttak mellom verdsettelsene. Uten eksterne kontantstrømmer kan du bruke [CAGR-kalkulatoren](/no/tools/cagr-calculator/) til å regne om veksten mellom to verdier til årsbasis.
