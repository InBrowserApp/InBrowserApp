## Sammenlign Stripe-utbetalinger med bankinnbetalinger

Åpne **Payout reconciliation** i Stripe og last ned CSV-filen **Itemized** for automatiske utbetalinger. Ta med utbetalingens ID og dato, saldotransaksjonens ID, rapporteringskategori, valuta, bruttobeløp, gebyr og nettobeløp. Ta med utbetalingens referansekode eller sporings-ID hvis den er tilgjengelig. Eksporter kontoutskriften for samme bankkonto og en periode som omfatter disse utbetalingene.

Åpne begge CSV-filene og knytt kolonnene i kontoutskriften til dato, beløp og valuta om nødvendig. Velg kontoens valuta hvis filen ikke har en valutakolonne. Angi beløp i hovedenheten for valutaen, for eksempel `1234.56` USD. Beløpene i kontoutskriften skal være positive for penger du har mottatt. Du kan også knytte til en kolonne med bankens referanse eller beskrivelse for å finne utbetalingene. Begge filene blir i nettleseren.

Legg til kolonnenavn på første rad i bankens CSV-fil. Bruk punktum som desimalskilletegn for beløp i Stripe-eksporten.

## Sjekk samsvar, gebyrer og refusjoner per utbetaling

Verktøyet grupperer Stripe-radene etter utbetalings-ID, summerer nettobeløpene og viser gebyrer og refusjoner i samme valuta. Det ser først etter en entydig utbetalings-ID, referansekode eller sporings-ID. Hvis referansen stemmer, men beløpet eller valutaen avviker, blir posten stående i rapporten til gjennomgang. Uten referanse foreslår verktøyet en entydig innbetaling med samme beløp og valuta innen tre dager fra Stripes utbetalingsdato.

Hvis flere innbetalinger eller utbetalinger kan passe, sjekk kontoutskriften før du velger. Stripes utbetalingsdato er en rapporteringsdato. Banken kan bokføre innbetalingen på en annen dag. Andre innbetalinger i bankfilen kan vises uten samsvar.

## Eksporter avvik for videre oppfølging

Velg **Eksporter avvik** for å lagre foreslåtte treff, avvik i beløp eller valuta og rader uten samsvar i en CSV-fil. Bruk utbetalings-ID og radnummeret i kontoutskriften til å finne hver post i kildefilene. Se [Stripes rapport for avstemming av utbetalinger](https://docs.stripe.com/reports/payout-reconciliation) for eksportfelter og tidspunkter for automatiske utbetalinger.

Differansen er bankinnbetalingen minus nettobeløpet fra Stripe og beregnes bare når begge beløpene har samme valuta.
