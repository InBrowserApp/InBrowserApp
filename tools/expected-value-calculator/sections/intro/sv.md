## Hur beräknar jag väntevärdet för en sannolikhetsfördelning?

Skriv ett möjligt utfall och dess sannolikhet på varje rad. Du kan klistra in två kolumner från ett kalkylblad utan rubriker eller tusentalsavgränsare. Sätt ett minustecken framför en förlust. Sannolikheten `1/4` kan också skrivas som `0,25` eller `25%`. Ta med procenttecknet om du anger ett procenttal.

Väntevärdet **E(X) = Σ x · P(x)** är medelvärdet på lång sikt. Multiplicera varje utfall med dess sannolikhet och summera bidragen. Medelvärdet behöver inte vara ett möjligt utfall vid ett enskilt försök.

## Exempel med en okänd sannolikhet

Ett marknadsstånd går med 20 i förlust en lugn dag, 10 i vinst en vanlig dag och 60 i vinst en dag med många kunder. Skriv in de här tre raderna med ett `?` för sannolikheten för en dag med många kunder.

```text
-20 25%
10 1/2
60 ?
```

De kända sannolikheterna har summan 0,75. Den saknade sannolikheten är alltså **0,25** och bidragen blir −5, 5 och 15. Den förväntade vinsten per dag är **15**, trots att vinsten aldrig blir exakt 15 under en enskild dag.

## Vad visar variansen och standardavvikelsen?

Variansen är det viktade medelvärdet av de kvadrerade avvikelserna från E(X), där sannolikheterna används som vikter. I exemplet är **Var(X) = 825**. Standardavvikelsen är kvadratroten ur variansen och blir ungefär **28,72** i samma enhet som vinsten. Två alternativ med samma väntevärde kan ha helt olika spridning.

Kalkylatorn kontrollerar summan med exakta bråk innan resultaten avrundas för visning. För tre lika sannolika utfall anger du `1/3` tre gånger. Tre gånger `0,333` blir bara 0,999. Har du relativa vikter eller antal kan du [beräkna viktat medelvärde](../weighted-average-calculator/). För normalfördelning, binomialfördelning eller Poissonfördelning kan du använda [kalkylatorn för sannolikhetsfördelningar](../probability-distribution-calculator/).
