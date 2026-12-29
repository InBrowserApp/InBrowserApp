## Konvertera en Claude-export till Markdown

Öppna Claude på webben eller datorn och begär en dataexport under **Settings → Privacy**. Ladda ner ZIP-filen från mejlet när den är klar. Öppna ZIP-filen här eller packa upp den och välj bara `conversations.json`. En Claude Code-sessionslogg eller en delad chattlänk har ett annat format.

Om du bara får `manifest.json` kan du ladda ner ZIP-filerna via länkarna i filen. Öppna en i taget och packa upp anteckningarna i separata mappar så att filer med samma namn inte skrivs över.

Sök på titel, välj en konversation och kopiera dess Markdown eller spara en **.md**-fil. Den nedladdade ZIP-filen innehåller alla läsbara chattar, även när en sökning är aktiv. Numrerade filnamn skiljer chattar med samma titel åt. För Obsidian kan du packa upp ZIP-filen i en mapp i ditt valv.

## Vad finns i varje anteckning?

En konversation med namnet ”Trädgårdsplan” börjar med `# Trädgårdsplan`. Dina meddelanden och Claudes svar visas under separata rubriker i exportens ordning. Listor, radbrytningar och kodblock i meddelandetexten bevaras. Flera versioner av ett svar kan visas tillsammans; konverteraren återskapar inte en vald gren.

Textblock prioriteras framför det äldre fältet med ren text så att svar inte upprepas. Konversationer utan läsbara meddelanden hoppas över. Spara filerna som du laddade upp till Claude separat. Originalfilerna ingår varken i exporten eller i Markdown-anteckningarna.

## Integritet och filgränser

Bearbetningen stannar i webbläsaren. Förhandsgranskningen visar Markdown som ren text och laddar inte länkade bilder. En annan app kan följa externa länkar eller visa inbäddad HTML. Granska privata uppgifter och länkar innan du importerar eller delar en anteckning.

Gränsen är **64 MiB för uppackad JSON** och **10 000 konversationer**. Använd [arkivvisaren](../archive-viewer/) för att hitta JSON-filen vid behov. För en OpenAI-export använder du [ChatGPT till Markdown](../chatgpt-to-markdown/). Prova [Markdown till PDF](../markdown-to-pdf-converter/) för att skriva ut en anteckning.
