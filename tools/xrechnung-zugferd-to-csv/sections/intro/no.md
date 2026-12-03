## Konverter XRechnung- og ZUGFeRD-fakturaer til én CSV-fil

Velg fakturafilene samlet, eller slipp dem her. Forhåndsvisningen viser én rad per faktura som kunne leses. Velg **Last ned CSV** for å lagre alle fakturaene, selv om forhåndsvisningen bare viser de første radene. Åpne den UTF-8-kodede CSV-filen i Excel, LibreOffice Calc eller Google Regneark. Hvis Excel legger alle dataene i én kolonne, importerer du filen som UTF-8 med komma som skilletegn. Importer fakturanumre som tekst for å beholde innledende nuller.

## Hvilke filer kan du bruke?

XRechnung bruker UBL eller CII som XML-format. For ZUGFeRD 2.x og Factur-X velger du en PDF med innebygd faktura-XML eller XML-filen som ble hentet ut av PDF-en. Hvis du har fått en vanlig eller skannet PDF uten innebygd XML, kan du be avsenderen om fakturaen i strukturert format. Filer som ble hoppet over, vises med filnavn og årsak. Du kan fortsatt laste ned fakturaene som kunne leses.

## Beløp og kreditnotaer i eksporten

CSV-filen inneholder kildefilnavn, fakturanummer, fakturadato, leverandør, dokumenttype, valuta, beløp eksklusive mva., merverdiavgift, beløp inklusive mva. og beløp til betaling. Hvert beløp kommer fra det tilsvarende feltet på fakturaen. Manglende beløp blir stående tomme. Beløpet til betaling kan avvike fra beløpet inklusive mva. på grunn av forskuddsbetalinger eller avrunding. Eksporten beholder valuta og fortegn slik de er oppgitt, også for kreditnotaer. Filtrer etter valuta før du summerer beløpene, og bruk dokumenttypen når du avstemmer kreditnotaer.

Filene behandles i nettleseren. Ta vare på de opprinnelige fakturaene. Bruk [Viser for e-fakturaer](/no/tools/e-invoice-viewer/) for å se fakturalinjene og betalingsopplysningene for én faktura.
