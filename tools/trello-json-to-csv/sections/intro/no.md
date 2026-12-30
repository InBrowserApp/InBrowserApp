## Eksporter en Trello-tavle til CSV

Åpne tavlemenyen i Trello, velg **Skriv ut, eksporter og del** og eksporter JSON. Lagre filen og åpne den her. Kontroller forhåndsvisningen og last ned CSV. Har du en Workspace-ZIP, pakk først ut JSON-filen for én tavle.

[Trellos eksportveiledning](https://support.atlassian.com/trello/docs/exporting-data-from-trello/) forklarer at tavlemedlemmer kan eksportere JSON. Trellos innebygde CSV-eksport krever et Premium-arbeidsområde. Konvertereren leser filen lokalt uten å koble til kontoen.

## Hva hver rad inneholder

Hver rad representerer ett kort i filrekkefølge. Et kort i listen Review tildelt Ana og Sam blir for eksempel én rad. Medlemsnavnene deler en celle, atskilt med semikolon. Lister og medlemmer kobles etter ID. En ID uten treff forblir synlig. Etiketter uten navn bruker fargen når den finnes.

CSV-filen bruker engelske kolonneoverskrifter. Den inneholder beskrivelser, kort-ID-er, lenker, start- og forfallsdatoer, fullføringsstatus og siste aktivitet. Datoene beholder opprinnelig tidssone. Arkiverte kort er med. Filtrer `Card archived` og `List archived` separat for å utelate arkiverte kort og kort i arkiverte lister.

## Før du deler regnearket

Kort uten brukbart navn hoppes over. Kommentarer, vedlegg, egendefinerte felt og sjekklistepunkter utelates. CSV er for rapportering og kan ikke gjenopprette tavlen. Tekst som kan tolkes som en regnearkformel får en apostrof foran.

Kontroller private beskrivelser og medlemsnavn i [CSV-redigereren](../csv-editor/) eller [fjern sensitive kolonner](../csv-column-redactor/) før deling. For en Excel-arbeidsbok, [konverter CSV til XLSX](../csv-to-xlsx-converter/).
