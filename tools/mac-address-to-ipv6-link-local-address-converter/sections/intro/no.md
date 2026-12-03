## Hva er en IPv6 link-local-adresse?

Enheter på samme nettverkslenke bruker IPv6 link-local-adresser til blant annet nabooppdagelse. Adressene tilhører `fe80::/10`, og rutere holder denne trafikken på den lokale lenken. Konvertereren utleder én mulig link-local-adresse fra en 48-bits MAC-adresse med modifisert EUI-64, som beskrevet i [RFC 4291](https://www.rfc-editor.org/rfc/rfc4291.html#appendix-A).

### Når dette er nyttig

Velg **Én adresse** for å sjekke en enkelt adresse, eller **Flere adresser** for å konvertere en enhetsliste og overføre resultatene til et regneark. Sjekk nettverksinnstillingene for å finne adressen enheten faktisk bruker. Enheter kan ha en manuelt tildelt adresse eller bruke en annen grensesnittidentifikator, for eksempel en av metodene i [RFC 8064](https://www.rfc-editor.org/rfc/rfc8064.html).

### Slik fungerer EUI-64-tilordningen

1. Normaliser MAC-adressen til 48 bit.
2. Inverter `U/L bit` i den første byten.
3. Sett inn `ff:fe` i midten for å lage en 64-bits grensesnittidentifikator.
4. Plasser grensesnittidentifikatoren etter `fe80::` for å danne link-local-adressen.

### Støttede inndataformater

- `00:11:22:33:44:55`
- `00-11-22-33-44-55`
- `0011.2233.4455`
- `001122334455`

### Konverter flere adresser og eksporter til CSV

Velg **Flere adresser** og lim inn én MAC-adresse per linje. For eksempel blir `00:11:22:33:44:55` til `fe80::211:22ff:fe33:4455`, og `AA-BB-CC-DD-EE-FF` blir til `fe80::a8bb:ccff:fedd:eeff`. Du kan blande de støttede MAC-formatene i samme liste.

Hvert resultat beholder det opprinnelige linjenummeret og MAC-adressen, også når en adresse gjentas. Tomme linjer hoppes over. Ugyldige linjer markeres slik at du kan rette dem i listen. **Last ned CSV** eksporterer radene som ble konvertert, i samme rekkefølge som i listen. Filen inneholder feltene `line`, `mac_address` og `ipv6_link_local`. Både konvertering og eksport skjer i nettleseren.

### Valgfritt grensesnittssuffiks

Skriv inn et grensesnitt som `eth0` eller `en0` når en lokal kommando trenger en soneindeks for å velge nettverkslenke. Konvertereren legger til `%` og grensesnittnavnet på adressen, eller på hver adresse i en liste. La feltet stå tomt for å få IPv6-adresser uten suffiks.
