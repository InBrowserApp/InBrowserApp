## Slik finner du SFD og MFM for flere tall

Skriv inn to eller flere heltall, eller lim inn en kolonne fra et regneark. Mellomrom, komma og linjeskift skiller tallene fra hverandre. Skriv derfor `1200` for ett tusen to hundre. Begge svarene oppdateres mens du skriver. Åpne **Utregning trinn for trinn** for å se hvordan hvert nytt tall påvirker svarene.

Velg **Prøv eksempel** for å sette inn `12, 18, 24`. Største felles divisor (SFD), også kalt største felles faktor (SFF), er **6**. Minste felles multiplum (MFM) er **72**. I engelske oppgaver brukes GCD, GCF eller HCF for SFD og LCM for MFM.

## Når bruker jeg SFD, og når bruker jeg MFM?

**Fordel i like grupper.** Du vil fordele 12 blyanter, 18 klistremerker og 24 kort på så mange poser som mulig. Hvis alle posene skal ha samme innhold og du skal bruke alt, kan du fylle 6 poser. Hver pose får 2 blyanter, 3 klistremerker og 4 kort. SFD er det største tallet som går opp i både 12, 18 og 24.

**Finn neste felles avgang.** Tre busser går samtidig. Den første går hvert 12. minutt, den andre hvert 18. minutt og den tredje hvert 24. minutt. Første gang de går samtidig igjen, er etter 72 minutter. For positive heltall er MFM det minste positive tallet som alle tallene går opp i. Det gir også minste fellesnevner for brøker som `1/12`, `1/18` og `1/24`. Bruk [Brøkkalkulator](/no/tools/fraction-calculator/) for å legge sammen to brøker om gangen eller forkorte svaret.

## Slik fungerer utregningen

Euklids algoritme finner SFD ved å dele med rest flere ganger. For 18 og 12 får du `18 = 1 × 12 + 6` og `12 = 2 × 6 + 0`. Den siste resten som er forskjellig fra null, er 6. For å finne MFM deler du det ene tallet på 6 og ganger resultatet med det andre. Det gir `12 ÷ 6 × 18 = 36`.

Når du tar med neste tall, fortsetter du de to utregningene hver for seg. SFD for 6 og 24 er fortsatt 6. For å finne MFM for **36** og **24** bruker du den største felles divisoren for akkurat disse to tallene. Den er 12. Da får du `36 ÷ 12 × 24 = 72`.

## Hva skjer med negative tall og null?

Kalkulatoren bruker absoluttverdiene av tallene, så `-12, 18` gir 6 og 36. Hvis ett av tallene er null, blir MFM null. SFD for 0 og 18 er 18. Når alle tallene er null, bruker denne kalkulatoren 0 som svar på begge utregningene. Kalkulatoren regner med heltall, så selv store svar er nøyaktige og alle sifrene blir med når du kopierer dem.
