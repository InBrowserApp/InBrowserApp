## Extrahera hyperlänkar från Excel

Välj en okrypterad `.xlsx`- eller `.xlsm`-fil på högst 32 MiB. Välj ett kalkylblad eller sök efter mål, celladress eller länktext. Kopiera ett mål, alla träffar ett per rad eller ladda ner CSV med blad, cell, mål och text. Upprepade länkar behåller sina ursprungliga platser.

En produktkatalog kan exempelvis visa **Manual** i cell B7 medan målet är `https://example.org/manual.pdf`. Export av bara synlig text skulle förlora adressen. En intern länk som `#Prices!A1` pekar på en cell i samma arbetsbok.

## Vilka länkar ingår?

Verktyget läser infogade cellänkar och direkta formler som `=HYPERLINK("https://example.org","Guide")` med ett citerat mål. Ett länkat område visas en gång med första cellens text. Sparade värden kan skilja sig från formateringen i Excel. Relativa sökvägar förblir relativa.

Formler som bygger ett mål från andra celler utvärderas inte. Granska dem i [Excel-formelextraheraren](../excel-formula-extractor/). Länkar på bilder och former ingår inte. För adresser i ren text, klistra in cellerna i [URL-extraheraren](../url-extractor/).

Bearbetningen sker i webbläsaren. Granska mål före användning. CSV-fält som kan tolkas som formler får en inledande apostrof.
