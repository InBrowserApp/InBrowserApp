## Sammenlign to konverteringsrater

Bruk én datarad per gruppe. For en registreringstest oppgir du antall unike besøkende som ble tildelt hver versjon, og hvor mange som registrerte seg. Bruk samme observasjonsperiode og definisjon av konvertering i begge grupper. En som registrerer seg to ganger telles én gang.

I eksemplet konverterer 100 av 1000 besøkende på A og 120 av 1000 på B. Ratene er 10 % og 12 %.

- **Absolutt forskjell** er B minus A: en økning på 2 prosentpoeng.
- **Relativ endring** deler forskjellen på A: en økning på 20 %. Når A er null, er forholdet udefinert, men forskjellen i prosentpoeng gjelder fortsatt.

## Er forskjellen statistisk signifikant?

Den tosidige z-testen undersøker om ratene er ulike i en av retningene. Under hypotesen om like konverteringssannsynligheter summeres konverteringene i begge grupper og deles på totalt antall besøkende for å få r. Med gruppestørrelser nA og nB er standardfeilen `√(r × (1 − r) × (1/nA + 1/nB))`. Del forskjellen mellom andelene på denne feilen for å få z.

p-verdien er under hypotesen sannsynligheten for en minst like ekstrem testobservator i en av retningene. I eksemplet er den omtrent 0,153, over grensen 0,05. Dataene påviser ingen forskjell, men beviser ikke at versjonene er like gode. En statistisk signifikant endring kan også være for liten til å begrunne utrulling.

## Når brukes testen?

Bruk uavhengige, tilfeldig tildelte grupper og én sammenligning planlagt på forhånd. Gjentatt kontroll og stopp straks p faller under 0,05 øker antall falske positive. Flere varianter eller måltall krever også justeringer.

Kalkulatoren utfører ikke z-testen hvis en gruppe har færre enn 10 konverteringer eller 10 uten konvertering, enten observert eller forventet ved like konverteringsrater. Gang størrelsen på hver gruppe med den samlede raten r og med 1 − r for å finne forventede antall. Ved små antall kan Fishers eksakte test vurderes. Les mer om halesannsynligheter i [sannsynlighetsfordelingskalkulatoren](/no/tools/probability-distribution-calculator/).
