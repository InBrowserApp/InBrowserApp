## Lag en sannhetstabell og et Karnaugh-diagram

Velg to, tre eller fire variabler. Velg en utgangsverdi i sannhetstabellen eller Karnaugh-diagrammet for å veksle mellom `0`, `1` og `X`. Endringer vises begge steder. De små tallene i diagrammet viser radindeksen i sannhetstabellen. Celle `5` i diagrammet med fire variabler svarer for eksempel til `A B C D = 0 1 0 1`.

Velg **SOP** eller **POS** for å se et minimalt boolsk uttrykk. Velg en gruppe for å fremheve cellene som tilhører den, og bruk **Kopier uttrykk** for å ta med resultatet. **Tøm** setter gjeldende tabell til `0`. Tabellen for hvert antall variabler beholdes når du bytter mellom dem. Bruk **Angre** for å få tilbake forrige tabell etter at du har endret en verdi, tømt tabellen eller lastet inn et eksempel.

## Prøv en gruppe som går over kanten av diagrammet

I standardeksempelet med fire variabler er cellene `0, 2, 5, 7, 8, 10, 13, 15` lik `1`. Radene og kolonnene følger Gray-kodens rekkefølge `00, 01, 11, 10`. Nabocellene skiller seg dermed i nøyaktig én inngangsbit. Venstre og høyre kant grenser til hverandre, og det samme gjør øvre og nedre kant.

I de fire hjørnene er `B = 0` og `D = 0`, noe som gir termen `B'D'`. I cellene `5, 7, 13, 15` er `B = 1` og `D = 1`, noe som gir termen `BD`. Til sammen får vi `B'D' + BD`, som er sant når `B` og `D` har samme verdi.

## Hva er SOP, POS og valgfrie verdier?

Med **sum av produkter (SOP)** grupperer du celler med `1`. Hver gruppe gir en OG-term, og termene kombineres med ELLER. Med **produkt av summer (POS)** grupperer du celler med `0`. Hver gruppe gir en ELLER-term, og termene kombineres med OG. En apostrof markerer negasjon, så `B'` betyr IKKE B.

Sett utgangsverdien til `X` hvis begge verdiene er tillatt for den aktuelle inngangskombinasjonen. En gruppe kan ta med slike celler hvis det gir færre termer eller færre variabelforekomster. Verktøyet minimerer først antallet termer, deretter antallet variabelforekomster. Forskjellige uttrykk kan ha samme minimum.
