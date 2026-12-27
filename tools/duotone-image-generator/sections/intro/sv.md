## Så skapar du ett duotonefoto

Välj en stillbild i PNG, JPEG eller WebP eller prova exemplet. Välj ett färgpar och justera **Skuggor** och **Högdagrar**. Använd **Byt plats på färgerna** för att lägga den ljusare färgen i skuggorna. Jämför med originalet och ladda ner PNG-filen med ursprungliga pixelmått.

För en affisch eller artikelrubrik kan du prova djupt violetta skuggor och varmt gula högdagrar. För en diskret ton, sänk styrkan så att en del av originalfärgen syns. Du kan hämta färger från en logotyp med [bildpalettverktyget](/sv/tools/image-palette-extractor/).

## Så kopplas färgerna till ljusstyrkan

Vid full styrka kopplas svart till skuggfärgen och vitt till högdagerfärgen. Varje mellanliggande pixel får en blandning. Filtret viktar rött, grönt och blått med 0,299, 0,587 och 0,114 för att uppskatta ljusstyrkan. Med svarta och vita ändpunkter blir en rent röd pixel grå med RGB-värdet 76 i varje kanal.

Om bilden ser platt ut, välj färger med större skillnad i ljusstyrka eller [justera kontrasten först](/sv/tools/image-brightness-contrast/). Två färger med liknande ljusstyrka kan dölja detaljer även när kulörerna skiljer sig mycket.

## Innehåller PNG-filen bara två färger?

En digital duotone innehåller mellantoner som bevarar mjuka övergångar i hud, moln och skuggor. Prova [bilddithering](/sv/tools/image-dithering/) för ett mönster av svarta och vita punkter. PNG-filen innehåller RGB-pixlar med ursprunglig transparens och inga separata dekorfärgsplåtar för tryck med två färger.

Bearbetningen stannar i webbläsaren. Redigeraren tar emot stillbilder på högst 64 MiB och 12 megapixlar, med högst 8 192 pixlar per sida.
