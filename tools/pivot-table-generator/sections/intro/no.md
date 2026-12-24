## Lag en pivottabell fra CSV

Lim inn celler fra Excel eller Google Regneark inkludert overskriftsraden, eller åpne en UTF-8 CSV- eller TSV-fil. Gi hver kolonne et unikt navn. Hvis kolonnene ser feil ut, velg skilletegnet eksplisitt. For en arbeidsbok, [eksporter først et ark som CSV](/no/tools/spreadsheet-data-export/).

For en salgsrapport, velg **Region** for rader og **Vare** for kolonner. Velg **Sum** og bruk **Antall** som verdi. Hvis region Nord har to tebestillinger på 2 og 5 og én kaffebestilling på 3, viser raden 7 for te, 3 for kaffe og 10 totalt. Velg **Tell rader** for å telle de tre bestillingene. La kolonner være uvalgt for ett resultat per region.

## Totaler og tomme celler

Hver total bruker de opprinnelige postene. En gruppe med 2 og 4 og en gruppe med bare 12 har samlet gjennomsnitt **6**, beregnet som `(2 + 4 + 12) / 3`. Gjennomsnittet av de to gruppegjennomsnittene ville feilaktig gitt 7,5.

Radantall inkluderer poster med tomme verdier. Sum, gjennomsnitt, minimum og maksimum hopper over tomme verdier. Et tomt resultat betyr at ingen poster bidro. Null er et beregnet resultat. Tomme gruppeetiketter danner en egen gruppe. Etiketter skiller mellom store og små bokstaver, og grupper vises i rekkefølgen de først forekommer.

## Kopier eller last ned sammendraget

Velg desimalpunktum eller komma som brukes i tallene. Fjern tusenskilletegn, valutasymboler og enheter først. Gjennomsnitt avrundes til 12 gjeldende sifre. Kopier tabellen som tabulatordelt tekst eller last ned UTF-8 CSV. Eksporten inneholder verdier uten formler. Etiketter som kan starte formler får en apostrof foran.

Dataene blir i nettleseren. Inndatagrensen er 256 KiB, 100 kolonner og 50 000 celler. Ved for mange grupper, prøv et mindre detaljert felt eller filtrer i [CSV-redigereren](/no/tools/csv-editor/).
