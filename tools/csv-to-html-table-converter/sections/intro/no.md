## Gjør regnearkceller om til en HTML-tabell

Kopier et område fra Excel eller Google Sheets og lim det inn her. Du kan også åpne en UTF-8 CSV- eller TSV-fil. Regnearkceller bruker vanligvis tabulatorer. Hvis forhåndsvisningen deler en verdi feil, velg skilletegn manuelt. Komma, tabulator, semikolon og loddrett strek støttes.

CSV-posten `001,"Tea, green",4` har for eksempel tre felt. Anførselstegnene bevarer kommaet i det andre feltet. Innledende nuller i `001` beholdes. Bruk to doble anførselstegn for et bokstavelig anførselstegn inne i et sitert felt. Tomme linjer hoppes over, men tomme celler telles. Alle poster må ha like mange felt. Bruk [CSV-editoren](/no/tools/csv-editor/) for å rette et manglende felt.

## Lag meningsfulle overskrifter

Bruk første rad til kolonnenavn og første kolonne til radoverskrifter når de identifiserer resten av raden. Konvertereren legger til `scope="col"` eller `scope="row"` i de tilsvarende `<th>`-cellene. En kort `<caption>` kan identifisere tabellen for skjermleserbrukere, for eksempel «Kafépriser i euro». Se [W3Cs veiledning om tabeller med to overskrifter](https://www.w3.org/WAI/tutorials/tables/two-headers/).

## Kopier koden eller lagre en side

**Kopier HTML** kopierer bare tabellen til et nettsted eller CMS. **Last ned HTML** lagrer en fullstendig UTF-8-side. Forhåndsvisningen bruker nettstedets stil. Tabellen har ingen innebygd stil og kan derfor arve CSS fra siden din. Linjeskift i siterte felt blir `<br>`, og tekst som `<b>` escapes i stedet for å tolkes som markup.

Konverteringen skjer i nettleseren. Grensen er 64 KiB, 2 000 celler og 50 kolonner. For en GitHub-README kan du prøve [Markdown-tabellredigereren](/no/tools/markdown-table-editor/).
