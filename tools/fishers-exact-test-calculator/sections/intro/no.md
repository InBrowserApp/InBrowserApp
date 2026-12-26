## Når bruke Fishers eksakte test

Bruk testen til å sammenligne to uavhengige grupper når hver observasjon har ett av to utfall. Den fungerer med små antall, også celler med null, der [kjikvadratilnærmingen](../chi-square-test-calculator/) kan være upålitelig. Tell hver observasjon én gang. Parvise svar fra de samme personene før og etter en endring krever en metode for parede data, som McNemars test.

## Slik skriver du inn en 2×2-krysstabell

Anta at 1 av 10 kunder i gruppe A fornyet et abonnement, mot 11 av 14 i gruppe B. Skriv inn fornyelser under **Ja** og manglende fornyelser under **Nei**. Lim inn disse to radene i en celle eller last eksempelet.

```text
1   9
11  3
```

Utvalgets oddsratio er `(1 × 3) / (9 × 11)`, omtrent **0,0303**. Den sammenligner odds, ikke prosentandelene som fornyet. En teller på null gir 0, og en nevner på null gir ∞. Ingen korreksjon legges til. Programvare som rapporterer et betinget estimat av oddsratio, kan gi et annet tall.

## Slik tolker du p-verdiene

Når rad- og kolonnesummene er faste, følger antallet fornyelser i A en hypergeometrisk fordeling under antakelsen om uavhengighet. Den tosidige p-verdien summerer sannsynlighetene for alle tabeller som er like sannsynlige som eller mindre sannsynlige enn den observerte tabellen. Her er **p ≈ 0,00275946**. Dette tyder på en sammenheng, men viser ikke hva som forårsaket forskjellen.

Bruk en ensidig test bare hvis du valgte retningen før du så dataene. For lavere odds i A teller du tabeller med høyst én fornyelse i A; for høyere odds teller du dem med minst én. Begge halene inkluderer den observerte tabellen. For større eksperimenter som måler økning i konvertering, prøv [A/B-testkalkulatoren](../ab-test-significance-calculator/).
