## Så byter du ut en färg i en bild

Öppna en stillbild i PNG-, JPEG- eller WebP-format. Välj en pixel i förhandsvisningen för att hämta dess ursprungliga färg eller ange en sexsiffrig hexkod. Välj en ny färg eller gör alla matchande pixlar genomskinliga. Jämför resultatet med originalet innan du laddar ned PNG-filen. Bilden stannar i din webbläsare.

Om du vill ändra en logotyp från orange till blå anger du `#FF8800` som ursprunglig färg och `#2563EB` som ny färg. När toleransen är noll ändras bara pixlar med exakt samma RGB-värden. Alla områden med den färgen ändras även om de ligger långt ifrån varandra.

## Hur fungerar toleransen?

Öka toleransen stegvis om en JPEG-bild har små nyansskillnader längs kanterna. Med reglaget anger du det största tillåtna avståndet mellan färger i RGB-färgrymden som en procentandel av avståndet mellan svart och vitt. Vid 100 % matchar alla synliga pixlar. Eftersom alla matchande pixlar får samma nya färg kan skuggningar och texturer försvinna vid hög tolerans.

## Gör en enfärgad bakgrund genomskinlig

Om bakgrunden är vit väljer du vitt och aktiverar ”Gör genomskinlig”. Då försvinner även vita detaljer i motivet. För foton med en komplex bakgrund kan du prova [Ta bort bakgrund från bild](/sv/tools/image-background-remover/).

Rutnätet visar genomskinliga områden och följer inte med i PNG-filen. När du byter färg behåller varje pixel sin ursprungliga opacitet. Med ”Gör genomskinlig” blir alla matchande pixlar helt genomskinliga. PNG-filen har samma pixelmått som originalet och använder 8 bitar per kanal.
