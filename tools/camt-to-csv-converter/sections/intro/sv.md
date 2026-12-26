## Hur öppnar jag ett CAMT.053-kontoutdrag i Excel?

Välj bankens **CAMT.053 XML**-kontoutdrag eller prova exemplet. Kontrollera konto, datum och belopp i förhandsvisningen och ladda sedan ner CSV-filen. Importera den i Excel som UTF-8 med komma som avgränsare. Ange konto- och referenskolumner som **Text** för att behålla inledande nollor. Om kalkylprogrammet använder decimalkomma, välj en nationell inställning som läser decimalpunkt vid import av belopp.

## Vilka transaktioner finns i CSV-filen?

Varje bankpost (`Ntry`) blir en rad. En kreditering på EUR 1250.00 visas som **1250.00** och en debitering på EUR 48.75 som **-48.75**. Valutan har en egen kolumn. Filtrera på konto, valuta och poststatus innan du summerar belopp. Ingående och utgående saldo ingår inte.

En gruppbetalning kan innehålla flera transaktionsdetaljer under en post. Omvandlaren tar med bankens totalsumma en gång och kombinerar tillgängliga namn och betalningsuppgifter på samma rad. Bokföringsdatum anger när banken bokförde posten. Valutadagen används vid ränteberäkning.

## Vilka filer kan jag använda?

Använd ett okomprimerat ISO 20022-kontoutdrag i UTF-8 med meddelandet `BkToCstmrStmt`. CAMT.052-rapporter, CAMT.054-aviseringar och betalningsinstruktioner är andra meddelanden. CSV-filen är en sammanfattning. Behåll XML-filen för avstämning och bankspecifika detaljer.

För andra bankexporter, prova [OFX till Excel](../ofx-to-excel/) eller [QIF till CSV](../qif-to-csv-converter/).
