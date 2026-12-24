## Dela en JSON-fil i mindre filer

Välj **Antal poster** för batchimport eller **Filstorlek** för uppladdningsgränser. Välj filen, ange gränsen och ladda ner ZIP-filen. Packa upp den och importera de numrerade delarna i ordning. Bearbetningen sker i webbläsaren. Varje del är giltig på egen hand.

En JSON-fil måste innehålla en array på toppnivå. Med två poster per fil blir `[1, 2, 3]` till `[1,2]` och `[3]`. Med 2 500 poster och gränsen 1 000 innehåller de tre filerna **1 000**, **1 000** och **500** poster. Nästlade arrayer och objekt stannar med sin överordnade post. Stora ID:n som `9007199254740993` behåller alla siffror.

## JSON-arrayer och JSON Lines

Använd `.json` för en array. För `.jsonl` eller `.ndjson` anger du ett fullständigt JSON-värde per rad. Tomma rader hoppas över. Varje utdatafil behåller indataformatet. Använd först [JSON- och JSONL-konverteraren](/sv/tools/json-jsonl-converter/) för att byta format.

## Så fungerar storleksgränsen

En KB är 1 000 byte och en MB är 1 000 000 byte. Gränsen omfattar arrayens hakparenteser och kommatecken eller radbrytningen efter varje JSON Lines-post. Den gäller varje uppackad fil. Ett tecken kan kräva flera UTF-8-byte. Höj gränsen om en enskild post inte får plats.

Använd en UTF-8-fil på högst **100 MiB**. En ZIP kan innehålla högst **2 000 filer**. För fler delar, höj antalet poster eller storleken per fil. Använd [Slå ihop JSON-filer](/sv/tools/merge-json-files/) inom dess fil- och storleksgränser för att kombinera arrayer igen.
