## Slik kontrollerer du et telefonnummer

Skriv inn ett nummer med plusstegn og landskode. For et nasjonalt nummer velger du landet eller regionen der nummeret ble tildelt. En innledende `+` har forrang foran dette valget. Bruk [verktøyet for å trekke ut telefonnumre](../phone-number-extractor/) for å finne flere numre i en e-post eller et dokument.

Velg for eksempel Storbritannia og skriv inn `020 7946 0958`. Den første nullen er her et nasjonalt oppringingsprefiks. Internasjonalt vises samme nummer som `+44 20 7946 0958`. Behold de opprinnelige sifrene når du skriver inn et nasjonalt nummer. I noen land, blant annet Italia, kan en innledende null være en del av det internasjonale nummeret.

## Hvilket format skal jeg kopiere?

- **E.164** bruker et plusstegn og opptil 15 sifre inkludert landskoden. Lagre `+442079460958` i en kontaktdatabase for dette eksemplet. Bruk et tekstfelt for å beholde plusstegnet.
- **Internasjonalt** og **Nasjonalt** bruker vanlige mellomrom og skilletegn for visning. Den nasjonale formen forutsetter at leseren kjenner regionen.
- **Telefonlenke** gir en URI for et nettsted eller et [vCard](../vcard-generator/). Skriv inn `+1 202 555 0148 ext. 23` for å få `tel:+12025550148;ext=23`. Internnummeret vises separat fra hovednummeret og er ikke med i E.164.

## Hva betyr et gyldig resultat?

En mulig lengde alene er ikke nok. Kontrollverktøyet bruker nummereringsreglene i libphonenumber-js til å kontrollere sifrene også. En nylig innført nummerserie kan mangle til reglene oppdateres. Korte tjenestenumre og nødnumre omfattes ikke av kontrollen.

Nummeret blir i nettleseren. Ingen samtale eller melding sendes. Et treff beviser ikke at noen eier nummeret eller at det kan motta anrop eller tekstmeldinger.
