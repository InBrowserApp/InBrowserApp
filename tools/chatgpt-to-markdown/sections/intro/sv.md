## Konvertera ChatGPT-historik till Markdown

Begär en dataexport i ChatGPT under **Inställningar → Datakontroller → Exportera data**. Ladda ner arkivet från mejlet när det är klart. Öppna ZIP-filen här eller packa upp den och välj `conversations.json`. Om exporten är uppdelad i filer som `conversations-000.json` och `conversations-001.json`, välj JSON-filerna tillsammans.

Sök efter en konversation med titel. Kopiera dess Markdown eller spara en enskild **.md**-fil. ZIP-nedladdningen innehåller **alla läsbara konversationer** i filerna du öppnade, även när en sökning är aktiv. Varje anteckning har ett nummer i filnamnet så att chattar med samma titel hålls isär.

## Vad anteckningarna innehåller

Varje anteckning börjar med konversationens titel och följs av rubriker för dina meddelanden och ChatGPT:s svar. Markdown-listor, länkar och avgränsade kodblock i meddelandetexten bevaras. Förhandsgranskningen visar ren text så att länkar och inbäddade bilder inte laddas här. Granska känsligt innehåll och externa länkar innan du öppnar en anteckning i en annan app eller delar den.

Om du redigerar en fråga eller genererar ett nytt svar kan flera grenar skapas. Om du till exempel bad om två versioner av en resplan följer anteckningen grenen som var vald vid exporten. Den kombinerar inte versionerna. Om det aktiva meddelandet saknas godtar konverteraren en enda entydig väg. Brutna kedjor, tvetydiga chattar och konversationer utan synlig text räknas som överhoppade.

## Exportens begränsningar

Konverteraren läser text från användaren och assistenten. Dolda meddelanden, verktygsanrop, bilagor och bilddata utelämnas. Vissa källmarkörer från ChatGPT kan finnas kvar som text. Behåll originalarkivet om du behöver filerna eller alternativa svar.

Varje JSON-fil får vara högst 64 MiB, med 256 MiB JSON för konversationer och 10 000 konversationer per omgång. Om en ZIP-fil innehåller en annan ZIP-fil kan du först använda [arkivvisaren](../archive-viewer/) för att hitta konversationsfilerna. Öppna en sparad anteckning i [Markdown till PDF-konverteraren](../markdown-to-pdf-converter/) för att skriva ut den.
