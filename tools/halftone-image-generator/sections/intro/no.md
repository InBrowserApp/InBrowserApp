## Slik lager du et punktraster

Åpne et stillbilde i PNG, JPEG eller WebP, eller prøv bildet fra Apollo 11. Start med **12 px** mellom punktene og svart på hvitt for å etterligne avistrykk. Prøv mørkeblått på lysegult til en tegneserieplakat. God kontrast gjør motivet tydelig.

Velg **Faktisk størrelse** før du laster ned. I en skalert forhåndsvisning kan punktene se grå ut eller danne bølgemønstre (moaré). PNG-filen beholder de opprinnelige pikselmålene. Når gjennomsnittlig fargedekning beregnes for en rute, teller gjennomsiktige piksler som null. Rasterpunktet i samme rute kan likevel dekke dem.

## Hva gjør punktavstanden?

Et bilde med en bredde på 1 200 px har plass til 100 punkter i bredden ved 12 px avstand og 50 ved 24 px. Kort avstand bevarer detaljer i ansikter og bokstaver. Stor avstand gjør rasteret synlig på avstand. [Endre bildestørrelsen](../image-resizer/) først hvis sluttformatet er bestemt.

Gjennomsnittlig lysstyrke i hver rute avgjør hvor langt trykkfargen brer seg fra midten. Lyse ruter viser mer papir. Ved mellomgrått dekker fargen omtrent halve ruten. Punktene kan møtes i mørke skygger, og fargene kan blandes langs kantene.

## Punktraster eller dithering?

Rasterpunktene ligger i et fast rutenett og varierer i størrelse. [Dithering i svart-hvitt](../image-dithering/) fordeler svarte og hvite piksler for å gjengi gråtoner på monokrome skjermer. Vil du ha myke overganger uten punkter, kan du [lage et duotonebilde](../duotone-image-generator/).

Resultatet er en PNG uten gjennomsiktighet til grafisk bruk. Verktøyet lager ikke separate CMYK-plater og angir ikke fysisk rastertetthet for trykkpressen.
