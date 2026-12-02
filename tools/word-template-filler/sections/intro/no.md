## Slik fyller du ut en Word-mal med CSV-data

Skriv inn en plassholder som `{{Name}}` der verdien skal stå i Word-dokumentet. Bruk `Name` som kolonneoverskrift i CSV-filen, og legg inn en verdi for hver mottaker på en egen rad. Velg **Word-mal** og **CSV-data**. Velg deretter **Opprett Word-filer** og **Last ned ZIP**.

Skriv for eksempel `Gratulerer, {{Name}}!` i en diplommal. En CSV-fil med kolonneoverskriften `Name` og egne rader for `Alex` og `Mina` gir to Word-filer med hvert sitt navn. Filene nummereres i samme rekkefølge som radene i CSV-filen.

## Klargjør malen og dataene

Lagre malen som en ukryptert DOCX-fil. Plassholdere for tekst kan stå i avsnitt, tabeller, topptekster og bunntekster. Teksten som settes inn, overtar formateringen til plassholderen. Du kan derfor formatere feltene i Word på forhånd.

Bruk den første raden i CSV-filen til unike kolonnenavn. Skriv navnene nøyaktig som i plassholderne, med samme store og små bokstaver og samme mellomrom som i for eksempel `{{First name}}`. Ekstra kolonner kan bli stående i CSV-filen. Tomme celler gir tom tekst. Lagre regneark som UTF-8-kodet CSV for å bevare bokstaver med aksenter og tegn fra andre skriftsystemer. Tekstverdier som `00123` beholder nuller først i verdien.

## Åpne og kontroller de utfylte Word-filene

Pakk ut ZIP-filen og kontroller en av DOCX-filene før du sender resten. Malen, dataene og de opprettede filene blir i nettleseren. Åpne en fil i [Microsoft Word-viseren](../microsoft-word-viewer/). Bruk [Sammenlign Word-dokumenter](../compare-word-documents/) for å sjekke forskjeller i ordlyd mellom to filer.
