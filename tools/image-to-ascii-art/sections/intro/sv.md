## Gör en bild till ASCII-konst

Välj en stillbild i PNG, JPEG eller WebP eller prova exemplet. Anpassa bredden efter var du ska klistra in texten. Börja med 80 tecken för en terminal eller prova 120 för mer detaljer. Kopiera resultatet eller ladda ned en ren textfil.

En tydlig silhuett mot en enkel bakgrund fungerar oftast bättre än en rörig scen. Använd [bildbeskäraren](/sv/tools/image-cropper/) för att ta bort distraktioner eller fokusera på ett ansikte.

## Så blir bilden text

Varje tecken representerar ljusstyrkan i ett litet område. På ljus bakgrund används täta tecken som `@` och `#` för mörka områden. Ljusa områden använder punkter eller mellanslag. Invertera mappningen för ljus text på mörk bakgrund. Genomskinliga områden blandas med vald bakgrund.

De flesta tecken med fast bredd är högre än de är breda. Omvandlaren behandlar varje cell som dubbelt så hög som bred. En kvadratisk bild med 80 tecken på bredden ger därför 40 rader. Resultatet är begränsat till 320 rader.

## Behåll bildens justering

Använd ett typsnitt med fast teckenbredd och behåll mellanslag och radbrytningar. För en Markdown-README klistrar du in konsten i ett avgränsat kodblock. Minska bredden om raderna bryts. TXT-filen innehåller bara tecken och använder därför redigerarens färger och typsnitt.

För att skapa stora bokstäver av en fras kan du prova [ASCII-konstgeneratorn](/sv/tools/ascii-art-generator/). För att hämta skrivna ord ur en bild använder du [bild till text (OCR)](/sv/tools/image-to-text-converter/).
