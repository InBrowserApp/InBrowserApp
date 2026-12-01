## Konverter TopoJSON til GeoJSON

Åpne en `.topojson`- eller `.json`-fil. Eksporter alle navngitte objekter som én GeoJSON FeatureCollection, eller velg ett objekt for å laste det ned separat. Verktøyet gjør felles linjer (arcs) om til koordinater for hvert objekt og bruker transformasjonen som er lagret i TopoJSON-filen.

## Konverter GeoJSON til TopoJSON

Åpne en GeoJSON FeatureCollection, én Feature eller en frittstående geometri. Verktøyet bygger en TopoJSON-topologi med ett navngitt objekt og gjenbruker linjer langs felles grenser. Koordinatene beholder presisjonen fra kildefilen. Egenskaper og objekt-ID-er følger geometriene. Forløp med ekstra koordinatverdier, som høyde, deler linjer når hele forløpet stemmer overens.

## Når passer de ulike formatene?

TopoJSON grupperer sammenhengende geometrier ved hjelp av felles linjer. Det er nyttig for kart med tilgrensende områder og felles grenser. I GeoJSON har hvert objekt egne koordinater. Formatet kan brukes i kartredigeringsverktøy, GIS-programmer og nettkart. Prøv eksemplet med tilgrensende bydeler og et eget objekt for stasjoner.

## Forhåndsvis og last ned resultatet

Kartet viser en forhåndsvisning av objekter med geografiske koordinater. Nedlastingen inneholder hele utvalget, også objektene som faller utenfor kartforhåndsvisningen. Konverteringen bruker koordinatene fra filen og skjer lokalt i nettleseren.
