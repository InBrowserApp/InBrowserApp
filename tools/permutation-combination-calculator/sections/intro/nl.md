## Wanneer maakt de volgorde uit?

Voer het aantal verschillende items **n** in en hoeveel je wilt kiezen, **r**. Beide aantallen worden tijdens het typen bijgewerkt. Vraag jezelf af of het resultaat verandert als je twee gekozen items verwisselt.

- **Combinaties (nCr).** Kies 3 van 10 mensen voor een team. Dezelfde drie mensen vormen in elke volgorde één team. Er zijn **120** mogelijke teams.
- **Variaties (nPr).** Verdeel goud, zilver en brons onder 3 van dezelfde 10 mensen. Goud en zilver verwisselen verandert het resultaat. Er zijn **720** mogelijke podia.

Zonder herhaling zijn er 10 keuzes voor de eerste plaats, 9 voor de tweede en 8 voor de derde. Dat geeft `10 × 9 × 8 = 720`. Elk team verschijnt in `3! = 6` volgordes; delen door 6 geeft 120. Algemeen geldt `nPr = n! / (n − r)!` en `nCr = nPr / r!`. Het uitroepteken duidt een faculteit aan, met `0! = 1`.

## Wat als je een item meer dan eens mag kiezen?

Schakel **Herhaling toestaan** in om items opnieuw te gebruiken. Een code van drie cijfers met de cijfers 0 tot en met 9 heeft `10³ = 1000` mogelijkheden, inclusief 000. Voor geordende keuzes is de formule `n^r`. Gebruik voor ongeordende keuzes, zoals drie bolletjes uit tien ijssmaken, `C(n + r − 1, r)`. Dat geeft `C(12, 3) = 220` smaakcombinaties.

Nul items kiezen geeft één mogelijkheid: de lege keuze. Alle resultaten zijn exacte gehele getallen. Kopieer een aantal om alle cijfers te behouden. Gebruik de binomiale optie in de [calculator voor kansverdelingen](/nl/tools/probability-distribution-calculator/) voor de kans op een bepaald aantal successen in onafhankelijke proeven.
