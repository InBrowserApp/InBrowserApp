## Wanneer gebruik je Fishers exacte toets?

Gebruik deze toets om twee onafhankelijke groepen te vergelijken wanneer elke waarneming één van twee uitkomsten heeft. De toets werkt met kleine aantallen, ook met nulcellen, waarbij de [chi-kwadraatbenadering](../chi-square-test-calculator/) onbetrouwbaar kan zijn. Tel elke waarneming eenmaal. Gepaarde antwoorden van dezelfde personen voor en na een verandering vereisen een gepaarde methode zoals de toets van McNemar.

## Een 2×2-kruistabel invoeren

Stel dat 1 van de 10 klanten in groep A een abonnement verlengde, tegenover 11 van de 14 in groep B. Voer verlengingen in onder **Ja** en niet-verlengingen onder **Nee**. Plak deze twee rijen in een cel of laad het voorbeeld.

```text
1   9
11  3
```

De steekproef-oddsratio is `(1 × 3) / (9 × 11)`, ongeveer **0,0303**. Deze vergelijkt odds, niet de percentages verlengingen. Een teller van nul geeft 0 en een noemer van nul geeft ∞. Er wordt geen correctie toegevoegd. Software die een conditionele schatting van de oddsratio geeft, kan een ander getal opleveren.

## De p-waarden interpreteren

Bij vaste rij- en kolomtotalen volgt het aantal verlengingen in A onder onafhankelijkheid een hypergeometrische verdeling. De tweezijdige p-waarde telt de kansen op alle tabellen op die even waarschijnlijk of minder waarschijnlijk zijn dan de waargenomen tabel. Hier is **p ≈ 0,00275946**. Dit wijst op een verband, maar toont niet de oorzaak van het verschil.

Gebruik een eenzijdige toets alleen als je de richting koos voordat je de gegevens zag. Tel voor lagere odds in A de tabellen met hoogstens één verlenging in A; tel voor hogere odds die met minstens één verlenging. Beide staarten bevatten de waargenomen tabel. Probeer voor grotere experimenten om de stijging van conversie te meten de [A/B-testcalculator](../ab-test-significance-calculator/).
