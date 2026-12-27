## Konverter MAC-adresser mellom formater

Lim inn én 48-biters MAC-adresse per linje. Du kan blande formater mellom linjene. Velg et utdataformat og bytt til små bokstaver ved behov. Kopier den formaterte kolonnen til et regneark eller last ned en tekstfil. Listen blir i nettleseren din.

En Windows-inventareksport kan for eksempel vise `00-00-5E-00-53-AB`, mens en Cisco-svitsj oppgir samme adresse som `0000.5e00.53ab`. Formater begge listene likt og bruk [listesammenligneren](../list-comparer/) for å sammenligne dem.

## Fire måter å skrive samme adresse på

- **Kolon** skiller seks byte, som i `00:00:5E:00:53:AB`.
- **Bindestreker** skiller også byte, som i `00-00-5E-00-53-AB`.
- **Cisco-punktum** skiller tre grupper med fire tegn, som i `0000.5E00.53AB`.
- **Heksadesimalt uten skilletegn** bruker alle de 12 tegnene, som i `00005E0053AB`.

Endring av skilletegn eller store og små bokstaver lar alle 48 bit være intakte. Innledende nuller, duplikater og rekkefølgen på ikke-tomme linjer beholdes. Formater celler i regnearket som tekst før du limer inn, for å unngå automatisk tallkonvertering.

## Hvorfor er en linje ugyldig?

Bruk sifrene `0–9` og bokstavene `A–F` eller `a–f`. Se etter manglende nuller, blandede skilletegn eller ekstra kolonner. Et produsentprefiks eller en 64-biters identifikator er ikke en fullstendig 48-biters adresse. Velg den første ugyldige linjen for å rette den før eksport. Hver omgang kan inneholde opptil 5 000 adresser og 100 000 tegn.

Verktøyet kontrollerer bare syntaksen. Det verifiserer ikke eierskap til enheten og endrer ikke nettverksinnstillinger. Bruk [oppslag av MAC-adresser](../mac-address-lookup/) for å kontrollere et registrert prefiks.
