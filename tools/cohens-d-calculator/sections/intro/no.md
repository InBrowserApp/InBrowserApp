## Hvor langt fra hverandre ligger gruppene?

Cohens d uttrykker forskjellen mellom to gjennomsnitt i standardavvik. Bruk den til å sammenligne uavhengige grupper målt på samme skala, for eksempel to klasser som tar samme prøve. Skriv inn utvalgsstørrelse, gjennomsnitt og utvalgets standardavvik for hver gruppe. Hvis en artikkel oppgir standardfeilen til gjennomsnittet, multipliserer du den med kvadratroten av utvalgsstørrelsen for å finne standardavviket i et enkelt tilfeldig utvalg.

Anta at 20 elever i gruppe A får 85 poeng i gjennomsnitt og 20 i gruppe B får 80. Begge utvalgenes standardavvik er 10 poeng. Forskjellen på fem poeng gir `d = (85 − 80) / 10 = 0.5`, og Hedges’ g er omtrent 0,4901. Bytt gruppene for å snu begge fortegnene uten å endre størrelsen. En positiv effekt er ikke nødvendigvis ønskelig hvis lavere skår er bedre.

## Slik beregnes Cohens d og Hedges’ g

Det samlede standardavviket er kvadratroten av det vektede gjennomsnittet av utvalgsvariansene. Vekten til hver gruppe er utvalgsstørrelsen minus én. Kalkulatoren deler gjennomsnittet i A minus gjennomsnittet i B på dette standardavviket. Hvis begge gruppene har null variasjon, finnes det ingen skala å dele på.

Cohens d har en tendens til å overvurdere størrelsen på effekten i populasjonen ved små utvalg. Hedges’ g multipliserer d med korreksjonsfaktoren `J(ν) = Γ(ν/2) / (√(ν/2) × Γ((ν−1)/2))`, der Γ er gammafunksjonen og `ν = nA + nB − 2`. Etter hvert som utvalgene blir større, nærmer estimatene seg hverandre.

## Velg riktig sammenligning

En samlet skala er lettest å tolke når populasjonene har omtrent lik variasjon. Vurder effekten opp mot forskjeller som er viktige i fagfeltet ditt. Effektstørrelsen alene fastslår ikke statistisk signifikans. Bruk [Welchs t-test](../two-sample-t-test-calculator/) for et konfidensintervall og en test av forskjellen mellom gjennomsnittene.

For rå observasjoner beregner du først [utvalgets standardavvik](../standard-deviation-percentile-calculator/) for hver gruppe. For skårer før og etter hos de samme personene kan du bruke en [paret t-test](../paired-t-test-calculator/) til å vurdere endringene.
