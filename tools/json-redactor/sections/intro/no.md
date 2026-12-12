## Skjul felt i JSON

Lim inn et JSON-objekt eller en array, eller åpne en UTF-8-fil. Velg **Finn felt** for å se feltnavnene og hvor ofte de forekommer. Vanlige navn som `email`, `password` og `access_token` er forhåndsvalgt. Søk i listen og merk andre felt du vil skjule. Søket filtrerer bare listen. Valgene dine gjelder fortsatt hele dokumentet.

Kontroller **Maskert JSON** før du kopierer eller laster den ned. **Rediger original** tar deg tilbake til inndataene. Behandlingen skjer lokalt i nettleseren.

## Hva skjer med nestede objekter og arrayer?

Når du velger `email`, erstattes alle verdier med akkurat dette navnet, også inne i arrayer. For eksempel blir `{"user":{"email":"ada@example.com","id":42}}` til `{"user":{"email":"[REDACTED]","id":42}}`. Navnet `Email` er et eget valg. Hvis et navn forekommer to ganger i samme objekt, erstattes begge verdiene.

Velger du `user` i samme eksempel, får du `{"user":"[REDACTED]"}`. Hele objektet erstattes med én streng, så valgte felt inni det øker ikke antallet erstatninger. Samme regel gjelder for arrayer. Verdier som ikke er valgt, beholder den opprinnelige skrivemåten, også store numeriske identifikatorer.

## Hva bør jeg kontrollere før jeg deler JSON?

Forslagene bygger på feltnavn. Private opplysninger kan fortsatt finnes i en nøkkel, en URL, en melding eller en streng som inneholder mer JSON. Les resultatet og kontroller feltene programmet ditt bruker. En plassholder endrer typen til et tall, objekt eller en array til en streng. Bruk den maskerte kopien som eksempel og behold originalen for programmer som krever de opprinnelige typene.
