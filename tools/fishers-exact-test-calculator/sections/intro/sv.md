## När används Fishers exakta test?

Använd testet för att jämföra två oberoende grupper när varje observation har ett av två utfall. Det fungerar med små antal, även celler med noll, där [chi-två-approximationen](../chi-square-test-calculator/) kan vara opålitlig. Räkna varje observation en gång. Parade svar från samma personer före och efter en förändring kräver en metod för parade data, som McNemars test.

## Så anger du en 2×2-kontingenstabell

Anta att 1 av 10 kunder i grupp A förnyade en prenumeration, jämfört med 11 av 14 i grupp B. Ange förnyelser under **Ja** och uteblivna förnyelser under **Nej**. Klistra in dessa två rader i en cell eller ladda exemplet.

```text
1   9
11  3
```

Stickprovets oddskvot är `(1 × 3) / (9 × 11)`, cirka **0,0303**. Den jämför odds, inte andelarna som förnyade. En täljare som är noll ger 0 och en nämnare som är noll ger ∞. Ingen korrigering läggs till. Programvara som ger en betingad skattning av oddskvoten kan ge ett annat värde.

## Så tolkar du p-värdena

När rad- och kolumnsummorna är fasta följer antalet förnyelser i A en hypergeometrisk fördelning under antagandet om oberoende. Det tvåsidiga p-värdet summerar sannolikheterna för alla tabeller som är lika sannolika som eller mindre sannolika än den observerade tabellen. Här är **p ≈ 0,00275946**. Det tyder på ett samband, men visar inte vad som orsakade skillnaden.

Använd ett ensidigt test bara om du valde riktningen innan du såg data. För lägre odds i A räknar du tabeller med högst en förnyelse i A; för högre odds räknar du dem med minst en. Båda svansarna inkluderar den observerade tabellen. För större experiment som mäter ökningen i konvertering kan du prova [kalkylatorn för A/B-test](../ab-test-significance-calculator/).
