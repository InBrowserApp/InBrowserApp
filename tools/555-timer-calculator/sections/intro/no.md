## Hvilken 555-modus bør jeg bruke?

Velg **Astabil** for et gjentatt signal, for eksempel en LED-blinker eller tonegenerator. Velg **Monostabil** for én puls etter et triggersignal. Oppgi motstandene og tidskondensatoren og velg enheter. Grafen viser den ideelle utgangen på pinne 3. Arbeidssyklusen er andelen av perioden utgangen er høy.

## Astabil frekvens og arbeidssyklus

I den klassiske NE555-oscillatoren kobles RA mellom positiv forsyning og utladningspinne 7. RB kobles mellom pinne 7 og pinnene 2 og 6, som er koblet sammen. Kondensatoren kobles fra dette punktet til jord. Den lades gjennom begge motstandene fra en tredel til to tredeler av forsyningsspenningen og lades ut gjennom RB.

Med motstand i ohm og kapasitans i farad blir tidene i sekunder. Høy tid er `ln(2) × (RA + RB) × C`, og lav tid er `ln(2) × RB × C`. Summen er perioden; frekvensen er den inverse av perioden. Høy tid delt på perioden gir arbeidssyklusen.

Med **10 kΩ, 47 kΩ og 10 µF** er høy tid omtrent 395,1 ms og lav tid 325,8 ms. Det gir **1,387 Hz** og **54,81 %** arbeidssyklus. Med positive motstander overstiger arbeidssyklusen alltid 50 % fordi ladingen tar lengre tid enn utladingen.

## Monostabil pulsbredde

En motstand kobler forsyningen til pinne 6 og 7, og kondensatoren kobler samme punkt til jord. En kort lav puls på pinne 2 starter tidsintervallet. Kondensatoren lades fra null til to tredeler av forsyningsspenningen. Utgangspulsen varer `ln(3) × R × C`, ofte avrundet til `1.1 × R × C`. Med 10 kΩ og 10 µF er dette omtrent **109,86 ms**.

Beregningene antar ideelle terskler og standardkobling uten styredioder. Komponenttoleranser, kondensatorlekkasje og koblingsforsinkelser påvirker resultatet. Sjekk databladet for komponenten. Bruk [RC-tidskonstantkalkulatoren](../rc-time-constant-calculator/) for kondensatorspenning eller [LED-motstandskalkulatoren](../led-resistor-calculator/) for å velge strømbegrensningsmotstand.
