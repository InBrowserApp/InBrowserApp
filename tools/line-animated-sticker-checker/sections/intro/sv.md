## Så kontrollerar du en animerad LINE-sticker

Välj en animerad PNG-fil för att se vilka krav den uppfyller och vad du behöver åtgärda. Välj **Spela upp animationen** för att se din sticker i rörelse och sedan **Visa första bildrutan** för att se stillbilden. Kontrollen sker i webbläsaren.

## APNG-krav för animerade LINE-stickers

- **Format och storlek.** Skicka in en animerad `.png` på högst 1 MB i RGB eller RGBA. Bildytan för en sticker får vara högst **320 × 270 px** och minst en sida ska vara **270 px** eller längre. En fil på 320 × 240 px uppfyller måttkraven. En fil på 256 × 256 px har för korta sidor.
- **Bildrutor och uppspelning.** Använd **5–20 bildrutor** och **1–4 uppspelningar**. En uppspelning ska vara exakt 1, 2, 3 eller 4 sekunder. Alla uppspelningar tillsammans får ta högst 4 sekunder. Till exempel ger 10 bildrutor om 100 ms en sekund per uppspelning, vilket blir fyra sekunder vid fyra uppspelningar. Minst två bildrutor ska skilja sig synligt åt.
- **Genomskinlig bakgrund.** Verktyget letar efter helt genomskinliga pixlar i varje bildruta som visas. Använd förhandsvisningen för att kontrollera att området runt motivet är genomskinligt. LINE visar den första bildrutan som en stillbild i Sticker Shop, så välj en bildruta som är tydlig även på egen hand.

Kontrollerna gäller en enskild sticker. Se [riktlinjerna för LINE Creators Market](https://creator.line.me/en/guideline/animationsticker/) och de [detaljerade uppspelningsreglerna](https://creator.line.me/en/guideline/animationsticker/detail/) för huvudbilden, ikonen i chattfliken, hela uppsättningen och innehållsgranskningen.

## Vad gör jag om APNG-filen fortfarande är större än 1 MB?

Prova att [komprimera APNG-filen](/sv/tools/apng-compressor/) så att den blir mindre än 1 MB med bibehållna pixlar och visningstider.

Förenkla detaljerade effekter, färgtoningar eller stora rörliga områden i ditt animationsprogram. Prova att använda färre bildrutor, men behåll minst fem och anpassa visningstiderna så att uppspelningen fortfarande uppfyller kraven. Exportera i RGB eller RGBA med genomskinlig bakgrund och kör kontrollen igen. Om du utgår från en GIF kan du börja med [GIF till APNG-konverteraren](/sv/tools/gif-to-apng-converter/). Om du redan har separata bilder kan du använda [APNG-skaparen](/sv/tools/apng-maker/).
