## Hvordan finner jeg kritisk linje i et prosjekt?

Skriv inn én aktivitet per linje i rekkefølgen **navn, varighet, forgjengere**. Skill feltene med semikolon eller tabulator. For eksempel betyr `Utvikling;3;Utforming,Korrektur` at Utvikling tar tre tidsenheter og først kan starte når både Utforming og Korrektur er ferdige. Lim inn rader fra et regneark uten overskriftsraden. Navnene må stemme nøyaktig, men radene kan stå i vilkårlig rekkefølge.

Bruk samme enhet hele veien, for eksempel timer eller arbeidsdager. Sett varigheten til 0 for en milepæl. Alle tidspunkter regnes fra prosjektstart. En aktivitet på to dager som starter ved 0, slutter ved 2. Da kan neste aktivitet starte. Beregningen forutsetter at ressursene er tilgjengelige, uten opphold i kalenderen eller ekstra ventetid mellom aktivitetene.

I eksemplet tar Planlegging 2 dager, Utforming 4 og Utvikling 3. Milepælen Lansering tar ingen tid. Denne linjen tar **9 dager**. Tekstarbeid og Korrektur tar til sammen 3 dager og går parallelt med Utforming. Legger du sammen alle varighetene, blir anslaget for høyt.

## Hva er forskjellen på total slakk og fri slakk?

Total slakk er hvor mye en aktivitet kan forsinkes uten å utsette prosjektslutt. Fri slakk er hvor mye aktiviteten kan forsinkes uten å flytte tidligste start for noen direkte etterfølger. Alle aktiviteter uten etterfølgere har prosjektslutt som felles frist.

Tekstarbeid er ferdig ved 4, og Korrektur kan starte med en gang. Tekstarbeid har **1 dag total slakk** og ingen fri slakk. Én dags forsinkelse flytter Korrektur til dag 5, mens Utvikling fortsatt kan starte ved 6. Tekstarbeid og Korrektur deler denne dagen. Brukes den to ganger, blir lanseringen forsinket.

## Hvordan håndterer kritisk linje-metoden (CPM) like lange forløp?

Beregningen framover bruker den høyeste verdien for tidligste slutt blant forgjengerne som tidligste start og legger til varigheten. Beregningen bakover bruker den laveste verdien for seneste start blant etterfølgerne som seneste slutt og trekker fra varigheten. Seneste start minus tidligste start gir total slakk.

Endre varigheten av Korrektur fra 1 til 2 dager. Begge grenene slutter nå ved 6, og prosjektet tar fortsatt 9 dager. Bruk knappene for å se begge de kritiske linjene. Forkorter du bare den ene grenen, er den andre fortsatt like lang.
