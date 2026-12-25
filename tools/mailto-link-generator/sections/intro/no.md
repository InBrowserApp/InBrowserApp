## Slik lager du en e-postlenke

Skriv inn en mottakeradresse, for eksempel `hello@example.com`. Legg til et emne eller en melding i ren tekst hvis du vil lage et utkast til avsenderen. Skill flere adresser med komma. Du kan også la mottakerfeltet stå tomt for å lage en mal som kan brukes flere ganger.

- Lim inn **mailto-lenken** i URL-feltet i nettstedsverktøyet, på en knapp eller i en signatur. For eksempel fyller `mailto:hello@example.com?subject=Status%20p%C3%A5%20bestilling` inn mottakeren og emnet «Status på bestilling».
- Sett **HTML-koden** inn i kildekoden til siden. Velg den synlige lenketeksten, for eksempel «Spør om en bestilling». Teksten vises ikke i e-posten.

## Mellomrom, spesialtegn og linjeskift

I en mailto-adresse blir et mellomrom til `%20`, et plusstegn til `%2B` og et linjeskift til `%0D%0A`. Skriv inn den opprinnelige teksten én gang. For eksempel blir `A & B` til `A%20%26%20B`. HTML-versjonen bruker `&amp;` mellom feltene slik at nettleseren leser adressen riktig. Bruk [verktøyet for koding og dekoding av URL-komponenter](/no/tools/url-component-encoder-decoder/) til å undersøke én kodet verdi.

## Hva skjer når noen åpner lenken?

En e-postapp som er satt opp, kan åpne et redigerbart utkast. Avsenderen leser gjennom det og velger om det skal sendes. Noen apper ignorerer Kopi eller Blindkopi, kutter ned lange utkast eller krever at en standardapp for e-post er valgt. Hold meldingen kort og test lenken på enhetene der den skal brukes. Du kan ikke legge ved filer via en vanlig mailto-lenke.

Alle feltene er synlige i lenken, også Blindkopi. Unngå private adresser og fortrolige opplysninger i offentlige lenker. Verktøyet godtar vanlige e-postadresser med ASCII-tegn uten visningsnavn. [E-postvalidatoren](/no/tools/email-validator/) kan sjekke formatet på adressen, men kan ikke bekrefte at postkassen finnes.
