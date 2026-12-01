## Extrahera bildrutor från GIF, APNG eller animerad WebP

Öppna en animation och använd bildrutans nummer eller pilknapparna för att granska enskilda rutor. Förhandsvisningen visar hela bildrutan som den ser ut vid uppspelning, inklusive delar som finns kvar från tidigare rutor. Ladda ned den valda bildrutan som PNG med de ursprungliga bildmåtten och genomskinligheten bevarad.

## Spara alla bildrutor och deras visningstider

Välj **Ladda ned alla bildrutor som ZIP** för att spara en serie numrerade PNG-filer. ZIP-filen innehåller `timing.csv` med filnamnet för varje PNG och bildrutans visningstid i millisekunder, som den är lagrad i animationen. I vissa bildvisare ligger mycket korta rutor kvar längre än den angivna tiden. Till exempel är 100 ms en tiondels sekund. Använd tiderna om du behöver återskapa en animation där bildrutorna visas olika länge.

## Hur hämtar verktyget bildrutor ur animationen?

Vissa format lagrar bara den del av bilden som ändras mellan rutorna. Verktyget använder förändringarna för att återskapa hela rutan. En APNG kan också innehålla en separat stillbild för äldre bildvisare. ZIP-filen innehåller animationens bildrutor i uppspelningsordning. Filerna bearbetas lokalt i din webbläsare.
