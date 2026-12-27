## Hvordan lager jeg en vindrose fra et regneark?

Lim inn én måling per linje med vindretningen først og vindhastigheten etterpå. Raden `270;4` betyr vind fra vest (W) med en hastighet på 4 i valgt enhet. Både 0° og 360° betyr nord. Hvis dataene viser retningen vinden blåser mot, legger du til 180° og trekker fra 360° dersom resultatet er 360° eller mer.

Velg enheten som brukes i målingene, og oppgi grenseverdiene i samme enhet. Tallene regnes ikke om når du endrer etiketten. Bruk målinger med jevne mellomrom hvis prosentene skal vise andeler av tiden. Hver rad teller like mye, så perioder med hyppigere målinger får større innvirkning.

## Hvordan leser jeg av vindretning og hastighetsklasser?

Hver stolpe peker i retningen vinden kom fra. Lengden viser hvor ofte vinden kom fra den sektoren. Fargene deler stolpen inn i hastighetsklasser med de laveste hastighetene nærmest sentrum. Bruk avstanden mellom ringene til å lese av prosentene.

Med åtte sektorer går nordsektoren fra 337,5° til og med 360° og fra 0° opp til, men ikke med, 22,5°. Nøyaktig 22,5° hører til nordøst (NE). Med seksten sektorer dekker hver sektor 22,5°, og den første grensen med klokka fra nord ligger ved 11,25°.

## Hvordan påvirker vindstille prosentene?

I eksemplet regnes hastigheter under 1 m/s som vindstille. Første klasse starter ved 1 m/s, andre ved 3 m/s og tredje ved 6 m/s. Du kan justere disse grensene. En hastighet som ligger nøyaktig på en grense, tilhører klassen som starter der. Er grensen for vindstille null, regnes bare hastighet null som vindstille. Skriv `;0` for en måling med vindstille uten angitt retning.

Med åtte sektorer viser fem av de 20 målingene vind fra vest. Stolpen mot vest når derfor 25 %. To målinger med vindstille utgjør 10 %. Stolpene til sammen viser de resterende 90 %. Last ned CSV-filen for å sjekke antall målinger per hastighetsklasse og hyppigheten for hver vindretning.
