## Gjør en Excel-liste om til telefonkontakter

Åpne en XLSX- eller XLS-arbeidsbok og velg et regneark. Bruk én rad per person. Konvertereren leser rader med innhold i det valgte synlige arket, også filtrerte eller skjulte rader. Fjern rader du vil utelate før du åpner filen. Behandlingen skjer i nettleseren.

Hvis første rad inneholder etiketter, lar du overskriftsvalget være på. Kontroller de foreslåtte kolonnene og koble til egendefinerte overskrifter. Kolonnebokstavene skiller like etiketter fra hverandre. For en liste uten overskrifter slår du av valget for å ta med den første kontakten.

## Kontroller navn og telefonnumre

Koble for eksempel kolonnen `Client` til fullt navn og `Mobile` til telefonnummer. En rad med `Alex Rivera` og `+1 202 555 0142` blir én kontakt. Hvis fullt navn er tomt, bruker konvertereren for- og etternavn sammen, deretter firma, telefon eller e-post i den rekkefølgen. Rader uten identifikator telles som hoppet over.

Lagre telefonnumre som tekst for å bevare landskoder og innledende nuller. Konvertereren kan beholde nuller fra et lagret visningsformat, men kan ikke gjenopprette sifre som Excel allerede har fjernet eller avrundet. Beregn formler på nytt og lagre arbeidsboken før konvertering.

## Importer VCF-filen

Last ned én UTF-8 vCard 3.0-fil for det valgte arket. Åpne VCF-filen i kontaktappen din eller velg den under «Importer» i Google-kontakter. Konvertereren eksporterer ett telefonnummer og én e-postadresse per kontakt. Importerer du samme liste to ganger, kan det oppstå duplikater.

For en CSV-liste bruker du [vCard- og CSV-konvertereren](../vcard-csv-converter/). For å dele kortene i separate filer bruker du [VCF-deleren](../vcf-splitter/).
