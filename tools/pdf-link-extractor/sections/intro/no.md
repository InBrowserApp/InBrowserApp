## Hent lenker fra en PDF

Velg en PDF for å se nettadressene bak klikkbar tekst og bilder. Søk etter et domene eller en del av en sti for å begrense listen. Kopier én URL, alle treff med én adresse per linje, eller last ned treff og sidetall som CSV. Kopiering og eksport inkluderer treff utenfor de synlige radene.

En rapport kan for eksempel lenke ordene «Les studien» på side 2 og 7 til `https://example.org/study`. Verktøyet viser adressen én gang med begge sidetallene. Sidene telles fra 1 i filrekkefølge, inkludert forsiden. Trykte sidetall kan være annerledes.

## Hvilke lenker vises?

Verktøyet leser HTTP- og HTTPS-mål fra PDF-lenkemerknader. PDF-leseren kan normalisere adresser, for eksempel legge til en avsluttende skråstrek etter et domene. Ulike søkestrenger og fragmenter som `#results` forblir separate. Interne sidehopp, bokmerker, e-postlenker og telefonnumre er utelatt.

Noen visningsprogrammer gjør trykte adresser klikkbare automatisk. Hvis PDF-filen bare inneholder tekst, bruk [PDF-tekstuttrekk](../pdf-text-extractor/) og deretter [Hent URL-er fra tekst](../url-extractor/). En skanning uten tekstlag kan først trenge [PDF-OCR](../pdf-ocr/).

## Kontroller målene før deling

Sammenlign adressene med synlige etiketter før du publiserer en brosjyre eller sender en rapport. PDF-filen blir i nettleseren. Verktøyet viser lenker som tekst uten å åpne dem eller sjekke om de virker. Kontroller ukjente domener og fjern private tilgangstokener fra lister du deler.
