## Slik tester du om to variabler har sammenheng

Bruk én rad for hver gruppe og én kolonne for hvert mulig svar. Skriv inn antall uavhengige observasjoner. Hver person eller enhet skal bare forekomme i én celle. Utelat prosenter, overskrifter og summer. Du kan lime inn celler direkte fra et regneark.

Anta at to butikker spør 60 ulike kunder hver om deres foretrukne leveringsalternativ. Kolonnene representerer henting, standardlevering og ekspresslevering, i den rekkefølgen.

```text
30  20  10
10  20  30
```

## Slik beregner du forventede antall og χ²

Hvis butikk og preferanse er uavhengige, er hvert forventede antall lik radsummen ganget med kolonnesummen og delt på utvalgsstørrelsen. Her har hver celle et forventet antall på 60 × 40 ÷ 120 = **20**. Tabellen med forventede antall følger samme rekkefølge som inndataene.

For hver celle deler du kvadratet av forskjellen mellom observert og forventet antall på forventet antall. Den første cellen bidrar med (30 − 20)² ÷ 20 = 5. Summen av alle seks bidragene gir **χ² = 20**. Antall frihetsgrader er (rader − 1) × (kolonner − 1), som gir **2**.

## Hva betyr p-verdien?

Under antakelsen om uavhengighet er den omtrentlige sannsynligheten for en minst like stor teststatistikk **0,0000454**. Dette tyder på en sammenheng, men fastslår ikke en årsak. Cramérs V beskriver styrken på sammenhengen på en skala fra 0 til 1. I dette eksemplet er den omtrent **0,408**.

Kalkulatoren bruker Pearsons test uten Yates’ kontinuitetskorreksjon, så resultater for en 2 × 2-tabell kan avvike fra programvare som bruker korreksjonen. Små forventede antall gjør tilnærmingen mindre pålitelig. Vurder Fishers eksakte test for en 2 × 2-tabell med lave antall. For å sammenligne gjennomsnittet i to grupper i stedet for antall, bruk [t-testen for to utvalg](../two-sample-t-test-calculator/).
