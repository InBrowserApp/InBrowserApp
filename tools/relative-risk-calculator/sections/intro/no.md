## Beregn relativ risiko fra en 2×2-tabell

Sammenlign to uavhengige grupper observert over samme periode. Skriv antall hendelser i første kolonne og antall uten hendelsen i den andre. Tell hver observasjon én gang. Gruppe B er referansen. Du kan lime inn to rader fra et regneark uten etiketter eller summer. Beregningene blir i nettleseren din.

Anta for eksempel at 20 av 100 bestillinger fra lager A kom for sent, mot 10 av 100 fra lager B. Last eksempelet eller lim inn disse tallene.

```text
20 80
10 90
```

Risikoen for sen levering er 20 % i A og 10 % i B. Relativ risiko er 2, så sen levering var dobbelt så sannsynlig i A. Den absolutte forskjellen er 10 prosentpoeng. Bytter du om radene, blir risikoforholdet 0,5 og forskjellen −10 prosentpoeng.

## Risikoforhold og oddsratio

Risiko deler antall hendelser på gruppens totale antall. Odds deler antall hendelser på antall uten hendelsen. I eksempelet er oddsratioen `(20/80)/(10/90) = 2.25`. Oddsen er 125 % høyere, mens risikoen er 100 % høyere. De to forholdstallene kan være svært forskjellige ved vanlige utfall.

Hvis observasjonene ble valgt ut etter utfall, som i en kasus-kontrollstudie, kan radandelene vanligvis ikke anslå risikoen i befolkningen. Bruk oddsratio for dette studiedesignet. For parede observasjoner av de samme personene kan du vurdere [McNemars test](../mcnemar-test-calculator/).

## Les 95 % konfidensintervallene

Kalkulatoren bruker Katz' logaritmiske metode for relativ risiko og Woolfs logaritmiske metode for utvalgets oddsratio. Hvert intervall beregnes på logaritmisk skala og transformeres tilbake. I eksempelet går de omtrentlige intervallene fra 0,987 til 4,05 for RR og fra 0,994 til 5,09 for OR. Begge inkluderer 1, så dataene er forenlige med ingen forskjell til tross for punktestimatene.

En celle med null hindrer begge intervallene. Kalkulatoren beholder de opprinnelige tallene uten å legge til 0,5. For små uavhengige utvalg gir [Fishers eksakte test](../fishers-exact-test-calculator/) en eksakt test for sammenheng. Bruk [konfidensintervallkalkulatoren](../confidence-interval-calculator/) for å estimere én hendelsesandel.
