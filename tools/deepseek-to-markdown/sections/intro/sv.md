## Så konverterar du en DeepSeek-export till Markdown

Öppna ZIP-filen från din dataexport i DeepSeek. Du kan också öppna en JSON-fil i taget. I nyare arkiv väljer du en konversation i `chat_sessions`. Filen `chat_session_index.json` listar chattarna men saknar själva meddelandena. För äldre exporter väljer du `conversations.json`.

Sök på titel och välj en konversation för att förhandsvisa Markdown som ren text. Kopiera texten eller spara en enskild **.md**-fil. Med ZIP-knappen laddar du ner **alla läsbara konversationer**, även när en sökning är aktiv. Numrerade filnamn håller isär anteckningar med samma titel.

## Vilka svar kommer med i anteckningen?

Anteckningen börjar med konversationens titel, följd av rubriker för dina frågor och svaren från DeepSeek. Listor och markeringar runt kodblock bevaras. Resonemangsblock, webbsökresultat, verktygsanrop och bilagor utelämnas.

Om du bad om två versioner av en resplan ingår bara den gren som valts i exporten. Verktyget följer länkarna till överordnade meddelanden från `current_message_id` eller `current_node`. Om inget val har gjorts måste det finnas en enda entydig väg genom konversationen. Tvetydiga eller brutna meddelandekedjor och konversationer utan läsbar text hoppas över. Behåll originalarkivet för alternativa svar och filer.

## Gränser och integritet

All bearbetning sker i webbläsaren. Varje JSON-fil får vara högst 64 MiB. Totalt tillåts 256 MiB JSON-data och 10 000 konversationer. Om ZIP-filen innehåller ytterligare ett arkiv kan du hitta chattfilerna i [arkivvisaren](../archive-viewer/).

Förhandsvisningen laddar inte in externa bilder eller innehåll från länkar. Granska känslig text och externa hänvisningar innan du delar en anteckning eller öppnar den i en annan app. För en utskriftsvänlig version kan du [konvertera Markdown till PDF](../markdown-to-pdf-converter/).
