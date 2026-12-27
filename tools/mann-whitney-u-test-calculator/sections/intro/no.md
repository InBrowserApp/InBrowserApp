## Når bruke Mann–Whitneys U-test

Mann–Whitneys U-test, også kalt Wilcoxons rangsumtest, sammenligner to uavhengige utvalg ved hjelp av observasjonenes rekkefølge. Sammenlign for eksempel tilfredshetsvurderinger fra to kundegrupper. Skriv inn hvert svar én gang, også gjentatte skårer. Bruk samme skala for begge grupper.

Nullhypotesen er at begge gruppene kommer fra samme fordeling. Testen er følsom for en tendens til høyere verdier i én gruppe. Å tolke en forskjell som en forskyvning av medianene krever like fordelingsformer og spredninger. En høy p-verdi viser ikke at gruppene er likeverdige.

## Tolkning av U og effektstørrelsen

Prøv A = `5 7 8 9 10` og B = `1 2 3 4 6`. Av de 25 parene med én observasjon fra hver gruppe er A høyere i 24. Kalkulatoren gir **U(A) = 24**, **U(B) = 1**, en tosidig p-verdi på omtrent **0.01587** og en rangbiserial korrelasjon på **0.92**.

Hvert tilfelle med like verdier gir et halvt poeng til hver gruppe. Noen tabeller oppgir bare den minste U-verdien. Her viser fortegnet til `2 × U(A) / (nA × nB) − 1` effektens retning. Positive verdier betyr høyere skårer i A. Velg en ensidig hypotese før du ser på resultatene.

## Slik beregnes p-verdier

Med opptil 40 observasjoner totalt samler kalkulatoren rangene, gir like verdier gjennomsnittsrang og teller alle mulige gruppetildelinger med de opprinnelige gruppestørrelsene. Den tosidige p-verdien er dobbelt så stor som den minste inklusive halens sannsynlighet, begrenset til 1. Annen programvare kan behandle like verdier annerledes.

For større utvalg brukes en normaltilnærming med korreksjon for like verdier og en kontinuitetskorreksjon på 0,5. Vær forsiktig hvis én gruppe er liten eller mange observasjoner deler rang. Hvis alle observasjonene er like, varierer ikke rangene.

For å sammenligne uavhengige gjennomsnitt, se [t-test for to utvalg](../two-sample-t-test-calculator/). Ved gjentatte målinger av de samme personene kan du vurdere en [paret t-test](../paired-t-test-calculator/) hvis differansene er tilnærmet normalfordelte, eller Wilcoxons fortegnsrangtest hvis differansene er symmetriske.
