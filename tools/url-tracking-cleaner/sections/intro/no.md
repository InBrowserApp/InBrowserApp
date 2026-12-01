## Slik fjerner du sporingsparametere fra en lenke

Lim inn en HTTP- eller HTTPS-adresse i **Lenker som skal renses**. For flere URL-er legger du én på hver linje. Resultatet oppdateres mens du skriver og viser antall og navn på fjernede parametere. Velg **Kopier resultat** for å kopiere listen. Verktøyet redigerer tekst i nettleseren uten å åpne lenkene.

## Hvilke sporingsparametere fjernes?

Verktøyet fjerner vanlige kampanjetagger som `utm_source` og `utm_campaign`, annonseklikk-ID-er som `fbclid` og `gclid` og enkelte delingsidentifikatorer på nettsteder som YouTube, Instagram, Spotify og Bilibili. For eksempel blir `https://example.com/search?q=coffee&utm_source=newsletter#results` til `https://example.com/search?q=coffee#results`. Søkeordet og fragmentet peker fortsatt til de samme resultatene.

## Hva beholdes i en renset URL?

Verktøyet beholder banen, fragmentet samt skrivemåte, koding og rekkefølge for søkeparametrene som beholdes. Dette gjelder blant annet YouTube-tidsstempler og ukjente nettstedsparametere. URL-er med vanlige signaturfelt som `X-Amz-Signature` eller `sig` beholdes intakte fordi endring av spørringen kan hindre tilgang. Adresser som ikke støttes og andre ikke-tomme linjer forblir slik de ble skrevet.
