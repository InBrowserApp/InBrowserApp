## Slik bruker du CSS-filtre på et bilde

Juster glidebryterne på eksemplet, eller velg et stillbilde i PNG, JPEG eller WebP fra enheten. Bildet blir i nettleseren. Bytt til originalen for å sammenligne effekten, og kopier deretter deklarasjonen inn i en CSS-regel for bildet. Originalfilen forblir uendret.

For et mer fargesterkt produktminiatyrbilde, prøv `filter: contrast(110%) saturate(125%);`. For å vise et monokromt bilde til noen holder pekeren over det, bruk `filter: grayscale(100%);` på bildet og `filter: none;` ved pekerberøring. Hold viktig informasjon synlig uten pekerberøring på berøringsskjermer.

## Hvorfor filterrekkefølgen betyr noe

Nettleseren bruker funksjonene fra venstre mot høyre. For eksempel gir `grayscale(100%) sepia(100%)` en varm brunfarge. Motsatt rekkefølge ender med et gråtonebilde. Generatoren bruker rekkefølgen i kontrollene og utelater nøytrale innstillinger. Tilbakestilling gir `filter: none;`.

Lysstyrke, kontrast og metning er uendret ved 100 %. Høyere verdier øker effekten. Fargetonerotasjon forskyver farger med en vinkel, mens uskarphet bruker CSS-piksler. Uskarpe kanter kan strekke seg utenfor bildet. Forhåndsvisningen klipper dem ved rammen.

## Hva påvirker et CSS-filter?

Et filter på en beholder påvirker også tekst og underelementer. Rett filteret mot selve bildet for å holde bildetekster skarpe. For å gjøre området bak et gjennomskinnelig panel uskarpt, bruk `backdrop-filter` på panelet. CSS-effekter kan reverseres, så bruk aldri uskarphet til å skjule privat informasjon.

For å lagre justerte piksler som PNG, bruk [justering av lysstyrke og kontrast](/no/tools/image-brightness-contrast/). For å endre synlig omriss, prøv [CSS clip-path-generatoren](/no/tools/css-clip-path-generator/).
