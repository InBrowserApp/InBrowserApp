## Del en VCF-fil i enkeltkontakter

En telefon- eller e-postapp kan eksportere en hel adressebok som én VCF-fil. Hvis en annen app bare importerer den første personen, del eksporten før import. Velg filen, la **Kontakter per fil** stå på 1 og velg **Del VCF**. Last ned en nummerert fil for en bestemt kontakt eller pakk ut ZIP-filen for å få alle.

## Lag mindre grupper for import

Tilpass antall kontakter per fil til importgrensen i mottakerappen. Med **105 kontakter** og gruppestørrelse **50** inneholder filene kontaktene 1–50, 51–100 og 101–105 i opprinnelig rekkefølge. Filnumrene viser til eksportrekkefølgen, som kan avvike fra rekkefølgen i kontaktappen.

## Hva skjer med bilder og telefonnumre?

Verktøyet beholder fullstendige vCard-poster, inkludert flere telefonnumre, innebygde bilder og egendefinerte felt. Gjentatte kontakter beholdes. Bruk [VCF-sammenslåing](/no/tools/vcf-merger/) for å fjerne identiske kopier eller kombinere filer igjen. Bruk [vCard til CSV-konvertereren](/no/tools/vcard-csv-converter/) for å se kontaktinformasjon i et regneark.

Filen må inneholde fullstendige vCard i versjon 2.1, 3.0 eller 4.0. Hvert kort starter med `BEGIN:VCARD` og slutter med `END:VCARD`. Hvis eksporten slutter midt i et kort, eksporter adresseboken på nytt. Behandlingen skjer i nettleseren. Nedlastede filer inneholder personopplysninger, så del bare kortene du vil sende.
