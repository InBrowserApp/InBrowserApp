## Sjekk en DCP-mappe før levering eller innlasting

Bruk **Velg DCP-mappe** for å åpne mappen som inneholder `ASSETMAP` eller `ASSETMAP.xml`. Verktøyet bruker AssetMap til å knytte ressurs-ID-er til filbaner, leser pakkelistene (PKL) og spillelistene (CPL) og varsler om manglende filer eller avvik i filstørrelse. Verktøyet leser XML-filene og sjekker størrelsene på enheten din.

Åpne en komposisjon fra listen for å se programtittel, spilletid, antall filmsegmenter (reels) og eventuelle lydspråk som er oppgitt i CPL. Spilletiden beregnes ut fra redigeringsfrekvensen (edit rate) og den avspillbare varigheten til hvert segment. Hvis CPL mangler opplysninger om lydspråk, viser verktøyet «Ikke oppgitt».

## Slik åpner du en CPL-fil i XML-format separat

Velg **Åpne CPL-fil (XML)** hvis du bare har fått spillelisten eller bare trenger programinformasjonen. Åpne hele DCP-mappen for å følge filreferansene og sammenligne filstørrelsene. Verktøyet støtter manifester i både SMPTE- og Interop-format.

## Hvorfor kan en supplerende DCP mangle ressurser?

En versjonsfil (Version File, VF) kan vise til bilde-, lyd- eller undertekstfiler i originalversjonen (Original Version, OV). Hvis avsenderen har levert en VF, avklar hvilken OV den krever, og sjekk at begge er tilgjengelige for innlasting. Hvis leveransen skal være selvstendig, sender du den manglende filbanen eller ressurs-ID-en til avsenderen, slik at riktig fil kan sendes på nytt.

Mappekontrollen sjekker referansene i manifestene, om filene finnes og om oppgitte filstørrelser stemmer. Verifisering av kontrollsummer, KDM-er og avspillingskompatibilitet krever et fullstendig DCP-verktøy eller en testinnlasting.
