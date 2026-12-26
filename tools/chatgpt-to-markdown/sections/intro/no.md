## Konverter ChatGPT-historikk til Markdown

Be om en dataeksport i ChatGPT under **Innstillinger → Datakontroller → Eksporter data**. Last ned arkivet fra e-posten når det er klart. Åpne ZIP-filen her eller pakk den ut og velg `conversations.json`. Hvis eksporten er delt i filer som `conversations-000.json` og `conversations-001.json`, velger du JSON-filene sammen.

Søk etter en samtale med tittel. Kopier Markdown eller lagre én **.md**-fil. ZIP-nedlastingen inneholder **alle lesbare samtaler** i filene du åpnet, selv når et søk er aktivt. Hvert notat har et nummer i filnavnet slik at samtaler med samme tittel holdes atskilt.

## Hva notatene inneholder

Hvert notat starter med samtaletittelen, fulgt av overskrifter for meldingene dine og svarene fra ChatGPT. Markdown-lister, lenker og avgrensede kodeblokker i meldingsteksten bevares. Forhåndsvisningen viser ren tekst slik at lenker og innebygde bilder ikke lastes inn her. Kontroller sensitivt innhold og eksterne lenker før du åpner et notat i en annen app eller deler det.

Hvis du redigerer et spørsmål eller genererer et svar på nytt, kan det oppstå flere grener. Hvis du for eksempel ba om to versjoner av en reiserute, følger notatet grenen som var valgt ved eksporten. Det kombinerer ikke de to versjonene. Hvis den aktive meldingen mangler, godtar konvertereren én entydig bane. Brutte kjeder, tvetydige samtaler og samtaler uten synlig tekst telles som hoppet over.

## Eksportens begrensninger

Konvertereren leser tekst fra brukeren og assistenten. Skjulte meldinger, verktøykall, vedlegg og bildedata utelates. Noen siteringsmarkører fra ChatGPT kan bli igjen som tekst. Behold originalarkivet hvis du trenger filene eller alternative svar.

Hver JSON-fil kan være opptil 64 MiB, med 256 MiB samtale-JSON og 10 000 samtaler per utvalg. Hvis en ZIP-fil inneholder en annen ZIP-fil, bruker du først [arkivviseren](../archive-viewer/) for å finne samtalefilene. Åpne et lagret notat i [Markdown til PDF-konvertereren](../markdown-to-pdf-converter/) for å skrive det ut.
