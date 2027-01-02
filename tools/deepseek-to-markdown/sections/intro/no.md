## Slik gjør du om en DeepSeek-eksport til Markdown

Åpne ZIP-filen fra dataeksporten i DeepSeek. Du kan også åpne én JSON-fil om gangen. I nyere arkiver velger du en samtale i `chat_sessions`. Filen `chat_session_index.json` inneholder en oversikt over samtalene, men mangler meldingene. For eldre eksporter velger du `conversations.json`.

Søk etter tittel og velg en samtale for å forhåndsvise Markdown som ren tekst. Kopier teksten eller lagre én **.md**-fil. ZIP-knappen laster ned **alle lesbare samtaler**, også når et søk er aktivt. Nummererte filnavn skiller notater med samme tittel fra hverandre.

## Hvilke svar kommer med i notatet?

Notatet begynner med samtaletittelen, etterfulgt av overskrifter for spørsmålene dine og svarene fra DeepSeek. Lister og markeringer rundt kodeblokker bevares. Resonneringsblokker, nettsøkeresultater, verktøykall og vedlegg utelates.

Hvis du ba om to versjoner av en reiseplan, tas bare grenen som er valgt i eksporten, med. Verktøyet følger koblingene til overordnede meldinger fra `current_message_id` eller `current_node`. Uten et valg må det finnes én entydig vei gjennom samtalen. Uklare eller brutte meldingskjeder og samtaler uten lesbar tekst hoppes over. Ta vare på originalarkivet for alternative svar og filer.

## Grenser og personvern

Behandlingen skjer i nettleseren. Hver JSON-fil kan være på opptil 64 MiB. Samlet grense er 256 MiB med JSON-data og 10 000 samtaler. Hvis ZIP-filen inneholder et nytt arkiv, kan du finne samtalefilene i [arkivviseren](../archive-viewer/).

Forhåndsvisningen laster ikke inn eksterne bilder eller innhold fra lenker. Se gjennom sensitiv tekst og eksterne henvisninger før du deler et notat eller åpner det i en annen app. For en utskriftsvennlig versjon kan du [gjøre om Markdown til PDF](../markdown-to-pdf-converter/).
