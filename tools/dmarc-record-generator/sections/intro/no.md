## Lag en DMARC-post av typen TXT

Skriv inn domenet i Fra-adressene i e-postmeldingene dine, velg en policy og legg til eventuelle postbokser som skal motta aggregerte rapporter. Generatoren bygger DNS-posten mens du endrer innstillingene. Kopier navnet og verdien hver for seg til en TXT-post hos DNS-leverandøren. For `example.com` er det fullstendige navnet `_dmarc.example.com`. Hvis leverandøren legger til sonenavnet, utelater du den delen av navnet. Det relative navnet for `_dmarc.news.example.com` i sonen `example.com` er for eksempel `_dmarc.news`. Hvis det allerede er publisert en DMARC-post, oppdaterer du den.

## Velg en DMARC-policy

Begynn med `p=none` når du vil se hvilke avsendere som består DMARC-kontrollen. Hvis du oppgir en adresse for aggregerte rapporter, legges taggen `rua` til. Denne posten ber om rapportering uten å be om karantene eller avvisning.

```text
v=DMARC1; p=none; rua=mailto:reports@example.com
```

Se gjennom rapportene og kontroller at legitime avsendere består kontrollen med domenesamsvar for SPF eller DKIM. `p=quarantine` ber mottakere behandle e-post som ikke består kontrollen, som mistenkelig. `p=reject` ber dem avvise slik e-post og passer som regel for domener som har god kontroll over hvem som kan sende. Bruk denne policyen først når legitim e-post har en DKIM-signatur som oppfyller kravet til domenesamsvar. Mottakerne bruker sine egne leveringsregler. I de avanserte innstillingene kan du velge en annen policy for underdomener eller kreve nøyaktig domenesamsvar for DKIM eller SPF.

## Publiser og kontroller posten

Lagre TXT-posten hos DNS-leverandøren og slå opp det fullstendige navnet når endringen har trådt i kraft. Hvis leverandøren har en grense på 255 byte per streng, deler du en lengre verdi i flere strenger i anførselstegn innenfor samme TXT-post. Hvis en adresse for aggregerte rapporter ligger på domenet til en annen organisasjon, kan det mottakende domenet måtte godkjenne at rapporter sendes dit. Generatoren lager posten i nettleseren. Publisering, DNS-verifisering og mottak av rapporter skjer via DNS- og e-postleverandørene. Se [RFC 9989 om DMARC-policy](https://www.rfc-editor.org/rfc/rfc9989.html) og [RFC 9990 om aggregerte rapporter](https://www.rfc-editor.org/rfc/rfc9990.html).
