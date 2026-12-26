## Hent ut domener fra en kolonne med URL-er

Lim inn én nettadresse per linje fra et regneark, en bokmerkeliste eller en rapport. Verktøyet fjerner protokoll, innloggingsinformasjon, port, sti, spørrestreng og fragment. Det beholder første forekomst av hvert domene i opprinnelig rekkefølge. Kopier resultatene til en ny kolonne eller last ned en ren tekstfil.

For eksempel gir `https://shop.example.co.uk/cart?id=42` og `www.example.co.uk` ett resultat: `example.co.uk`. Beholder du underdomener, får du i stedet to vertsnavn: `shop.example.co.uk` og `www.example.co.uk`. Slå av fjerning av duplikater for å beholde gjentatte treff.

## Hva regnes som et domene?

Standardresultatet er det registrerbare domenet, noen ganger kalt rotdomenet. Det omfatter det offentlige suffikset og etiketten rett til venstre for det. Hvis man bare tok de to siste delene av et vertsnavn, ville alle nettsteder under dette suffikset gitt `co.uk`.

Den medfølgende Public Suffix List inneholder også private suffikser. Dermed forblir `alice.github.io` og `bob.github.io` separate nettsteder. Resultatet skrives med små bokstaver. Internasjonale navn bruker ASCII-[Punycode](/no/tools/unicode-punycode-converter/): `bücher.de` blir `xn--bcher-kva.de`.

## Hvorfor er det færre resultater enn inndatalinjer?

Verktøyet godtar HTTP- og HTTPS-lenker, adresser som begynner med `//`, og vertsnavn uten protokoll, med valgfri sti. Tomme linjer, e-postadresser, IP-adresser, ugyldige vertsnavn, suffikser uten nettstedsnavn og suffikser som mangler i den medfølgende listen, hoppes over. Linjer som hoppes over, etterlater ingen plassholder, selv når duplikater beholdes. Behandlingen skjer i nettleseren og kontrollerer ikke om nettstedet finnes.

For lenker inne i avsnitt kan du først [hente ut URL-er fra tekst](/no/tools/url-extractor/). Bruk [HTML-lenkeekstraktoren](/no/tools/html-link-extractor/) for kildekoden til en side.
