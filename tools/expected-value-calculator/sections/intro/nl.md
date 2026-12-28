## Hoe bereken je de verwachtingswaarde van een kansverdeling?

Vul op elke regel een mogelijke uitkomst en de bijbehorende kans in. Je kunt twee kolommen uit een spreadsheet plakken zonder kolomkoppen of scheidingstekens voor duizendtallen. Zet een minteken voor een verlies. Je kunt de kans `1/4` ook schrijven als `0,25` of `25%`. Vergeet bij een percentage het procentteken niet.

De verwachtingswaarde **E(X) = Σ x · P(x)** is het gemiddelde op de lange termijn. Vermenigvuldig elke uitkomst met de bijbehorende kans en tel de bijdragen op. Dit gemiddelde hoeft zelf geen mogelijke uitkomst van één proef te zijn.

## Voorbeeld met een ontbrekende kans

Een marktkraam maakt op een rustige dag 20 verlies, op een gewone dag 10 winst en op een drukke dag 60 winst. Vul deze drie regels in met een `?` voor de kans op een drukke dag.

```text
-20 25%
10 1/2
60 ?
```

De bekende kansen zijn samen 0,75. De ontbrekende kans is dus **0,25**. De drie bijdragen zijn −5, 5 en 15. De verwachte dagwinst is **15**, al maakt de kraam op geen enkele dag precies 15 winst.

## Wat zeggen de variantie en de standaardafwijking?

Voor de variantie neem je het gewogen gemiddelde van de gekwadrateerde afwijkingen van E(X). De kansen zijn de gewichten. In dit voorbeeld geldt **Var(X) = 825**. De standaardafwijking is de wortel uit de variantie en bedraagt ongeveer **28,72**, in dezelfde eenheid als de winst. Twee opties met dezelfde verwachtingswaarde kunnen sterk verschillen in spreiding.

De calculator controleert de som met exacte breuken voordat de resultaten worden afgerond. Vul voor drie even waarschijnlijke uitkomsten drie keer `1/3` in. Drie keer `0,333` is samen maar 0,999. Heb je relatieve gewichten of aantallen, dan kun je het [gewogen gemiddelde berekenen](../weighted-average-calculator/). Voor een normale, binomiale of poissonverdeling gebruik je de [calculator voor kansverdelingen](../probability-distribution-calculator/).
