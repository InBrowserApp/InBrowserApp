## Regels met tekst behouden of verwijderen

Plak een logboek, een kolom met bestel-ID’s of een lijst met paden. Voer de zoektekst in en kies **Behouden** om overeenkomende regels te selecteren of **Verwijderen** om ze uit te sluiten. Het origineel blijft intact. Kopieer het resultaat of sla het op als UTF-8-tekstbestand.

Zoek bijvoorbeeld naar `error` in deze drie regels.

```text
09:00 INFO  start
09:01 ERROR timeout
09:02 INFO  no errors
```

De standaardzoekopdracht behoudt de laatste twee regels omdat `error` ook in `errors` voorkomt. Zoek naar `ERROR` met **Hoofdlettergevoelig** ingeschakeld om alleen de timeoutregel te behouden.

## Het begin of einde van een regel vergelijken

Kies **Verwijderen**, **Begint met** en `#` om commentaarregels te verwijderen. Een spatie vóór `#` verhindert een overeenkomst. Kies **Behouden**, **Eindigt op** en `.pdf` om PDF-paden te behouden. De punt is letterlijk en een spatie na de extensie telt mee.

Het filter behoudt de volgorde, spaties en dubbele exemplaren van geselecteerde regels. Lege regels tellen mee, maar een afsluitende regelafbreking voegt geen regel toe. Gebruik voor ontdubbelen of sorteren [Tekstregels sorteren](/nl/tools/text-line-sorter/).
