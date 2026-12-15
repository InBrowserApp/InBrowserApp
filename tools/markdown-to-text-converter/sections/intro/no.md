## Slik konverterer du Markdown til ren tekst

Lim inn notater i Markdown eller velg **Åpne fil** for å lese inn en lokal `.md`-fil. Den rene teksten oppdateres mens du skriver. Velg **Kopier tekst** for å lime inn resultatet i en e-post, et skjema eller en app som leser teksten høyt. Med **Last ned TXT** lagrer du den samme teksten som en fil i UTF-8. Konverteringen skjer i nettleseren, og originalfilen forblir uendret.

Velg **Prøv eksempel** for å se hvordan det fungerer. Overskriften `# Turplan` blir til `Turplan` på en egen linje, og `Vi møtes **fredag**` blir til `Vi møtes fredag`. Den avkryssede oppgaven `- [x] Bestill billetter` blir til `☑ Bestill billetter`. En oppgave som ikke er krysset av, begynner med `☐`.

## Slik beholder du lenkeadressene

Som standard blir `[museet](https://example.org/map)` til `museet`. Kryss av for **Ta med URL-er** for å få `museet (https://example.org/map)`. Dette fungerer også for referanselenker der adressen står et annet sted i dokumentet. Hvis selve adressen er lenketeksten, vises den bare én gang. For bilder tas alternativteksten med. Verktøyet henter ikke bilder og åpner ikke lenker.

## Hva skjer med lister, tabeller og kode?

Avsnittene holdes atskilt. Tegnet `>` foran sitater fjernes. Lister beholder punkttegn eller nummerering, og underpunkter får innrykk. Hver rad i en Markdown-tabell får en egen linje med tabulatorer mellom cellene. Dermed kan du lime resultatet inn i et regneark.

Verktøyet fjerner aksenttegnene (backticks) rundt kode i løpende tekst og markeringene som omgir kodeblokker. Selve koden blir stående uendret. I en kodeblokk beholder for eksempel `**fredag**` stjernene. Bruk [Markdown-forhåndsviser](/no/tools/markdown-previewer/) for å sjekke den opprinnelige formateringen. Med [Konverter Markdown til Word (DOCX)](/no/tools/markdown-to-word-converter/) får du et redigerbart dokument med formaterte overskrifter og klikkbare lenker.
