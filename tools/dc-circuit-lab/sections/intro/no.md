## Beregn strøm, spenningsfall og effekt i en likestrømskrets

Velg **Serie**, **Parallell** eller **Blandet**. Still deretter inn kildespenningen og verdiene for `R1`, `R2` og `R3`. Velg `Ω`, `kΩ` eller `MΩ` for hver motstand. Kretsskjemaet og resultatene oppdateres når du endrer en verdi. Verdiene blir værende når du bytter kobling, slik at du kan se hva som skjer når de samme komponentene kobles på ulike måter.

Resultatene viser den ekvivalente resistansen sett fra kilden, total strøm og total effekt som utvikles i motstandene. Tabellen viser spenningsfall, strøm og effekt for hver motstand. Kretsen er modellert med en ideell likespenningskilde og faste resistansverdier.

## Prøv en blandet kobling

I starteksempelet er `R1 = 100 Ω` seriekoblet med de parallellkoblede motstandene `R2 = 200 Ω` og `R3 = 300 Ω`. De to parallellkoblede motstandene har en ekvivalent resistans på `120 Ω`, slik at den totale resistansen blir `220 Ω`. Med en kildespenning på `9 V` er totalstrømmen omtrent `40.91 mA`. Spenningsfallet over `R1` er omtrent `4.09 V`, så spenningen over begge parallellgrenene er `4.91 V`. Bytt til **Serie** med de samme komponentene. Da øker resistansen til `600 Ω` og strømmen synker til `15 mA`.

## Hvordan påvirker koblingen resultatet?

- I en seriekobling summeres resistansene, og den samme strømmen går gjennom alle motstandene. En større resistans gir et større spenningsfall.
- I en parallellkobling er spenningen den samme over alle motstandene. Grenstrømmene summeres til totalstrømmen. Den ekvivalente resistansen er den inverse av summen av de inverse resistansene.
- I en blandet kobling finner du først den ekvivalente resistansen til de to parallellkoblede motstandene. Legg deretter til resistansen til den seriekoblede motstanden.

Bruk Ohms lov, `V = I × R`, til å kontrollere spenning og strøm i hver del av kretsen. Effekten er `P = V × I`. Med negativ kildespenning skifter strømmen og spenningsfallet fortegn i forhold til symbolene i skjemaet, mens effekten som utvikles i motstandene, fortsatt er positiv.
