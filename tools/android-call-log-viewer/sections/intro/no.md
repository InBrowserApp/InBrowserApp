## Se anropsloggen fra en Android-sikkerhetskopi

Ta med anropsloggen når du lager en sikkerhetskopi i **SMS Backup & Restore** fra SyncTech. Kopier XML-filen med anropsloggen til denne enheten og åpne den her. Pakk ut eventuelle ZIP-filer først. Velg en UTF-8-kodet XML-fil på opptil 32 MiB med høyst 100000 anrop. Bruk [Konverter SMS-sikkerhetskopi til CSV](/no/tools/sms-backup-to-csv-converter/) for den separate meldingsfilen.

## Finn tapte anrop eller se samlet samtaletid

De nyeste anropene vises øverst. Søk etter et kontaktnavn eller telefonnummer og velg en anropstype. Du kan for eksempel filtrere på tapte anrop for å se hvilke anrop fra et bestemt nummer du ikke svarte på. Avviste og blokkerte anrop har egne filtre. Ved skjult nummer kan nummerfeltet være tomt eller inneholde en negativ kode i eldre sikkerhetskopier.

Antall anrop og samlet varighet omfatter alle treff, også duplikater. Varigheten vises i timer, minutter og sekunder. To utgående anrop på 90 og 45 sekunder varer til sammen `00:02:15`. Summen bygger på registrert samtaletid. Mobiloperatøren kan beregne fakturert tid på en annen måte. Tidspunktene vises i UTC, så datoen kan avvike fra den på telefonen.

## Eksporter anropsloggen til et regneark

Last ned den filtrerte listen som en UTF-8-kodet CSV-fil. Hver rad inneholder tidsstempelet i UTC, opprinnelig Unix-tid i millisekunder, telefonnummer, kontaktnavn, anropstype med kode, varighet i sekunder og eventuell kode for nummervisning. SIM-kort-ID-er og sifre tastet etter oppringing utelates. Se [SyncTechs beskrivelse av XML-feltene](https://www.synctech.com.au/sms-backup-restore/fields-in-xml-backup-files/) for mer om kildefeltene.

Importer telefonnumre som tekst for å beholde innledende nuller. En apostrof beskytter celleverdier som kan tolkes som formler, blant annet numre som begynner med plusstegn. Behandlingen skjer i denne nettleseren. Hold den nedlastede filen privat eller [skjul kolonner med sensitive opplysninger](/no/tools/csv-column-redactor/) før du deler den.
