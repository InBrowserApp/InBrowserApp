## Hvordan leser jeg et Q-Q-plott for normalfordelingen?

Lim inn en kolonne med målinger eller residualer fra en modell i utvalg A. Den loddrette aksen viser de sorterte observasjonene. Den vannrette aksen viser de tilsvarende kvantilene i standardnormalfordelingen. Ligger punktene nær en rett linje, er formen på fordelingen i grove trekk forenlig med en normalfordeling.

I eksemplet svarer medianen 6 til den teoretiske kvantilen 0. Den største observasjonen, 15, ligger over referanselinjen. Verdien er høyere enn spredningen i den midtre delen skulle tilsi. Sjekk den opprinnelige registreringen og se etter mønstre blant nabopunktene før du vurderer en observasjon som uvanlig. Et Q-Q-plott alene kan ikke påvise normalfordeling.

## Hvordan beregnes normalkvantilene og referanselinjen?

For rang i blant n sorterte verdier er sannsynligheten `(i − a) / (n + 1 − 2a)`. Som i R-funksjonen `ppoints` er a lik 3/8 ved opptil 10 observasjoner og 1/2 ved større utvalg. Den inverse fordelingsfunksjonen til standardnormalfordelingen gjør hver sannsynlighet om til en vannrett koordinat. Andre beregningsmåter kan gi litt andre plasseringer i halene.

Linjen går gjennom punktene som kobler første og tredje teoretiske kvartil til de tilsvarende kvartilene i utvalget. I eksemplet er utvalgskvartilene 4 og 8. De beregnes ved lineær interpolasjon mellom tilstøtende rangposisjoner. Gjentatte verdier blir med i utvalget og kan danne vannrette trinn. Når kvartilene er like, vises ikke linjen.

## Hvordan sammenligner jeg to utvalg av ulik størrelse?

Bruk samme enhet for begge utvalgene. A vises på den vannrette aksen og B på den loddrette. Listene sorteres hver for seg. Er de like lange, danner de to minste verdiene det første paret, de to neste det andre og så videre. Ellers bestemmer den korteste listen antallet par. I den lengste listen interpoleres det lineært mellom påfølgende rangposisjoner fra minimum ved 0 % til maksimum ved 100 %.

I eksemplet ligger det andre av seks par ved 20 %. A gir 3,6 og B gir 4. Punktet ligger over `y = x` fordi B er større der. En tilnærmet parallellforskyvning kan tyde på ulik beliggenhet, mens endret stigning kan tyde på ulik spredning. CSV-filen inneholder alle parene, også når flere punkter overlapper.
