## Slik forenkler du en GeoJSON-fil

Åpne en GeoJSON-fil med lengdegrad og breddegrad i WGS 84. Velg hvilken andel av knekkpunktene du vil beholde, og bruk forenklingen. Bytt mellom Original og Forenklet på kartet, sammenlign antall knekkpunkter og filstørrelser, og last ned den forenklede GeoJSON-filen. Ved å forenkle linjer og polygongrenser kan filen lastes raskere på et nettkart.

## Hva betyr prosentandelen?

Prosentandelen gjelder knekkpunktene som kan fjernes. Med 35 % beholder verktøyet for eksempel omtrent 35 % av disse punktene. Endepunkter og forgreininger som må beholdes, kan øke den totale andelen. Sammenfallende felles grenser forenkles sammen. Verktøyet forsøker å beholde hvert polygonobjekt. Små hull og deler av flerdelte objekter kan miste detaljer.

## Dette beholdes i den forenklede GeoJSON-filen

Verktøyet beholder objekt-ID-er, egenskaper og punktkoordinater. Forenklede linjer og polygoner bruker lengdegrad og breddegrad. Bruk originalfilen hvis du trenger høydeverdiene til de geometriene. Undersøk resultatet i målestokken du skal bruke, før du velger en lav prosentandel. Originalfilen, kartvisningen og behandlingen blir værende i nettleseren.
