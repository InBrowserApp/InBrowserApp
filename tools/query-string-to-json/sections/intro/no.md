## Konverter URL-parametere til JSON

Lim inn en spørringsstreng, en skjemakropp kodet som `application/x-www-form-urlencoded` eller en fullstendig HTTP- eller HTTPS-URL. Resultatet oppdateres mens du skriver. Bare spørringen konverteres. Sideadressen og eventuelle fragmenter etter `#` utelates. Konverteringen skjer i nettleseren uten å åpne URL-en eller laste opp dataene.

For eksempel blir `?q=C%2B%2B+guide&tag=web&tag=api&page=02` til `{"q":"C++ guide","tag":["web","api"],"page":"02"}`. Dette er nyttig for å gjenskape en API-forespørsel eller kontrollere et filter som godtar flere verdier.

- Et plusstegn representerer et mellomrom. Bruk `%2B` for et bokstavelig plusstegn, `%26` for et og-tegn inni en verdi og `%23` for et nummertegn. Verdiene dekodes én gang med UTF-8.
- En nøkkel uten verdi, som `flag` eller `flag=`, gir en tom streng. Tall og boolske verdier forblir tekst, så ID-er som `007` beholder innledende nuller.
- Gjentatte nøkler danner arrayer i rekkefølgen verdiene forekommer. Hakeparenteser og punktum er del av nøkkelen. For eksempel gir `item[]=a&item[]=b` resultatet `{"item[]":["a","b"]}`.

## Konverter JSON tilbake til en spørringsstreng

Bruk «Bytt retning» for å legge resultatet i inndatafeltet, eller bytt retning før du limer inn JSON. Skriv inn et flatt objekt som `{"active":true,"id":[7,8]}`. Resultatet er `active=true&id=7&id=8` uten innledende spørsmålstegn. Bruk [URL-byggeren](../url-parser-builder/) til å kombinere det med en sideadresse.

Arrayer blir gjentatte parametere. Nøstede objekter, nullverdier og tomme arrayer har ingen entydig standardrepresentasjon i skjemaer. Velg formatet API-et forventer før du konverterer dem. For en JSON-streng innebygd i én parameter kan du i stedet bruke [URL-komponentkoderen](../url-component-encoder-decoder/).

## Hva endres ved en konvertering frem og tilbake?

En enkelt verdi blir en streng selv om den opprinnelig var et tall eller en array med ett element. Verdier med samme nøkkel grupperes, og mellomrom skrives som `+`. Skrivemåten og rekkefølgen på parameterne kan endres. Behold den opprinnelige URL-en hvis en tjeneste krever nøyaktig samsvar, for eksempel for en signert nedlastingslenke.
