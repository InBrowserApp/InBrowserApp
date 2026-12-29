## Konverter en Claude-eksport til Markdown

Åpne Claude på nettet eller skrivebordet og be om en dataeksport under **Settings → Privacy**. Last ned ZIP-filen fra e-posten når den er klar. Åpne ZIP-filen her, eller pakk den ut og velg bare `conversations.json`. En Claude Code-øktlogg eller en delt samtalelenke bruker et annet format.

Hvis du bare får `manifest.json`, kan du laste ned ZIP-filene via lenkene i filen. Åpne én om gangen og pakk ut notatene i hver sin mappe slik at filer med samme navn ikke overskrives.

Søk etter tittel, velg en samtale og kopier Markdown eller lagre én **.md**-fil. ZIP-filen du laster ned, inneholder alle lesbare samtaler, også når et søk er aktivt. Nummererte filnavn holder samtaler med samme tittel atskilt. For Obsidian kan du pakke ut ZIP-filen i en mappe i hvelvet ditt.

## Hva finnes i hvert notat?

En samtale kalt «Hageplan» begynner med `# Hageplan`. Meldingene dine og svarene fra Claude vises under egne overskrifter i eksportrekkefølge. Lister, linjeskift og kodeblokker i meldingsteksten bevares. Flere versjoner av et svar kan vises sammen; konvertereren gjenskaper ikke en valgt gren.

Tekstblokker prioriteres foran det eldre feltet med ren tekst, slik at svar ikke gjentas. Samtaler uten lesbare meldinger hoppes over. Behold originaleksporten hvis du trenger vedlegg, bilder, verktøyaktivitet eller andre data utenfor tekstutskriften.

## Personvern og filgrenser

Behandlingen skjer i denne nettleseren. Forhåndsvisningen viser Markdown som ren tekst og laster ikke inn lenkede bilder. En annen app kan følge eksterne lenker eller vise innebygd HTML. Kontroller private opplysninger og lenker før du importerer eller deler et notat.

Grensen er **64 MiB for utpakket JSON** og **10 000 samtaler**. Bruk [arkivviseren](../archive-viewer/) til å finne JSON-filen ved behov. For en OpenAI-eksport bruker du [ChatGPT til Markdown](../chatgpt-to-markdown/). Prøv [Markdown til PDF](../markdown-to-pdf-converter/) for å skrive ut et notat.
