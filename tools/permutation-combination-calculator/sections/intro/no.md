## Når er rekkefølgen viktig?

Skriv inn antall ulike elementer **n** og hvor mange du vil velge **r**. Begge antall oppdateres mens du skriver. Spør om resultatet endres dersom to valgte elementer bytter plass.

- **Kombinasjoner (nCr).** Velg 3 av 10 personer til et lag. De samme tre personene utgjør ett lag uansett rekkefølge. Det finnes **120** mulige lag.
- **Permutasjoner (nPr).** Del ut gull, sølv og bronse til 3 av de samme 10 personene. Bytter gull og sølv plass, endres resultatet. Det finnes **720** mulige pallplasseringer.

Uten tilbakelegging er det 10 valg for førsteplass, 9 for andreplass og 8 for tredjeplass. Det gir `10 × 9 × 8 = 720`. Hvert lag forekommer i `3! = 6` rekkefølger, så divisjon med 6 gir 120. Generelt er `nPr = n! / (n − r)!` og `nCr = nPr / r!`. Utropstegnet angir fakultet, med `0! = 1`.

## Hva om et element kan velges flere ganger?

Slå på **Tillat tilbakelegging** for å bruke elementer på nytt. En tresifret kode med sifrene 0 til 9 har `10³ = 1000` muligheter, inkludert 000. For ordnede valg er formelen `n^r`. For uordnede valg, som tre iskuler fra ti smaker, bruker du `C(n + r − 1, r)`. Det gir `C(12, 3) = 220` smakskombinasjoner.

Å velge null elementer gir én mulighet: det tomme utvalget. Alle resultater er eksakte heltall. Kopier et antall for å beholde alle sifrene. For sannsynligheten for et bestemt antall suksesser i uavhengige forsøk, bruk binomialvalget i [kalkulatoren for sannsynlighetsfordelinger](/no/tools/probability-distribution-calculator/).
