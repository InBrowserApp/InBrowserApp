## Välj en sannolikhetsfördelning

Använd **normalfördelningen** för en kontinuerlig variabel som kan beskrivas med en klockformad kurva. Medelvärdet `μ` anger kurvans mittpunkt och standardavvikelsen `σ` bestämmer spridningen. För standardnormalfördelningen gäller `μ = 0` och `σ = 1`.

Använd **binomialfördelningen** för att räkna antalet lyckade utfall i `n` oberoende försök där sannolikheten att lyckas är `p` i varje försök. Använd **Poissonfördelningen** för att räkna händelser inom ett visst tidsintervall eller område när de inträffar oberoende av varandra med en konstant genomsnittlig frekvens. Parametern `λ` är det förväntade antalet händelser i intervallet.

## Ange händelsen och dess gränser

Välj **Högst** för `P(X ≤ x)`, **Minst** för `P(X ≥ x)` eller **Mellan** för `P(a ≤ X ≤ b)`. Ange heltal som gränser för binomialfördelningen och Poissonfördelningen. Båda gränsvärdena ingår, så mellan 2 och 4 omfattar 2, 3 och 4. **Exakt** ger sannolikheten för ett bestämt antal.

För normalfördelningen kan gränserna vara decimaltal. Eftersom fördelningen är kontinuerlig är sannolikheten vid en enskild punkt noll. Det påverkar därför inte resultatet om gränsvärdet ingår. Resultatet visas som en sannolikhet från 0 till 1 och i procent.

## Räkneexempel

- **Normal.** Med `μ = 0` och `σ = 1` är sannolikheten mellan `−1` och `1` ungefär `0,68268949`, eller `68,268949 %`.
- **Binomial.** Med `n = 10` och `p = 0,5` är sannolikheten för exakt `5` lyckade försök `0,24609375`, eller `24,609375 %`.
- **Poisson.** Med `λ = 3` är sannolikheten för högst `2` händelser ungefär `0,42319008`, eller `42,319008 %`.
