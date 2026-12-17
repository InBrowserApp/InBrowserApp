## Legg skygge på tekst

Velg en myk skygge, glød eller stablet effekt. Skriv en overskrift og tilpass tekst- og bakgrunnsfargen til siden. Forhåndsvisningen bruker fargene, men **Kopier CSS** kopierer bare `text-shadow`-deklarasjonen. Lim den inn i CSS-regelen for overskriften.

`text-shadow: 0 3px 6px rgb(0 0 0 / 30%);` plasserer en svart skygge 3 piksler under bokstavene, med 6 pikslers uskarphetsradius og 30 % dekkevne. Første forskyvning flytter mot høyre, andre nedover. Negative verdier flytter mot venstre eller oppover. Null uskarphet gir en skarp kant.

## Kombiner skygger for glød eller skarp kant

Legg til opptil fire lag og velg et lag for å redigere det. Den første skyggen i den kommadelte listen vises foran de andre, bak teksten. Flytt et lag fremover for å plassere det nærmere bokstavene i tegnerekkefølgen.

For glød setter du begge forskyvninger til null og kombinerer en smal, lys skygge med en bredere, mykere skygge. For stablet effekt bruker du null uskarphet og øker begge forskyvningene for hvert påfølgende lag. Sjekk lesbarheten i størrelsen du skal bruke.

## Tekstskygge eller boksskygge?

`text-shadow` følger bokstavene og har verken spredningsradius eller inset-alternativ. For den rektangulære flaten bak teksten bruker du [CSS-boksskyggegeneratoren](/no/tools/css-box-shadow-generator/).
