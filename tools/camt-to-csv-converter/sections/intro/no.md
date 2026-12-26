## Hvordan åpner jeg en CAMT.053-kontoutskrift i Excel?

Velg bankens **CAMT.053 XML**-kontoutskrift eller prøv eksempelet. Kontroller konto, datoer og beløp i forhåndsvisningen og last deretter ned CSV-filen. Importer den i Excel som UTF-8 med komma som skilletegn. Sett konto- og referansekolonner til **Tekst** for å beholde innledende nuller. Hvis regnearket bruker desimalkomma, velg en nasjonal innstilling som leser desimalpunktum ved import av beløp.

## Hvilke transaksjoner vises i CSV-filen?

Hver bankpost (`Ntry`) blir én rad. En kreditering på EUR 1250.00 vises som **1250.00**, og en debitering på EUR 48.75 som **-48.75**. Valuta har en egen kolonne. Filtrer på konto, valuta og poststatus før du summerer beløp. Inngående og utgående saldo er ikke med.

En samlebetaling kan inneholde flere transaksjonsdetaljer under én post. Omformeren tar med bankens totalsum én gang og kombinerer tilgjengelige navn og betalingsopplysninger i samme rad. Bokføringsdatoen angir når banken bokførte posten. Valutadatoen brukes til renteberegning.

## Hvilke filer kan jeg bruke?

Bruk en ukomprimert ISO 20022-kontoutskrift i UTF-8 med meldingen `BkToCstmrStmt`. CAMT.052-rapporter, CAMT.054-varsler og betalingsinstruksjoner er andre meldinger. CSV-filen er et sammendrag. Behold XML-filen for avstemming og bankspesifikke detaljer.

For andre bankeksporter, prøv [OFX til Excel](../ofx-to-excel/) eller [QIF til CSV](../qif-to-csv-converter/).
