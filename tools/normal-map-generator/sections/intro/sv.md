## Så gör du en normalkarta av en höjdkarta

Välj en stillbild i PNG, JPEG eller WebP eller läs in exemplet med reliefplattor. En höjdkarta i gråskala med ljusa upphöjningar fungerar bäst. Om en skåra ser upphöjd ut vid rendering kan du invertera höjden. Justera styrkan och granska resultatet i verklig storlek innan du laddar ner PNG-filen.

En normalkarta ändrar hur ljuset faller på en yta utan att lägga till geometri. Fogarna i en tegelvägg kan se djupare ut medan konturen förblir densamma. I ett färgfoto tolkas ljusstyrkan som höjd. Målade detaljer, skuggor och reflexer kan skapa oönskade ojämnheter.

## OpenGL eller DirectX?

Välj **OpenGL (+Y)** om den gröna kanalens positiva riktning pekar uppåt, som i Godot. Välj **DirectX (−Y)** för motsatt riktning. Om ljuset verkar omvänt i höjdled kan du byta format eller invertera den gröna kanalen vid import. Gör bara det ena. Importera PNG-filen som normalkarta eller som data utan färgbehandling så att motorn läser kanalerna som riktningar.

## Färger och kanter

Ett Sobelfilter mäter lutningen i ett område på 3 × 3 pixlar. Styrkan skalar lutningarna innan vektorn normaliseras. Rött, grönt och blått kodar X, Y och Z i tangentrymden. Plana områden är blåvioletta med RGB-värdena `128, 128, 255`. Webbläsaren läser 8 bitar per kanal och behandlar genomskinlighet som om bilden låg på svart bakgrund. PNG-filen är ogenomskinlig och behåller bildens pixelmått.

Om texturen redan kan upprepas sömlöst kan du koppla ihop kanterna för att hämta pixlar från motsatt sida. Annars upprepar filtret närmaste kantpixel. Justera först [ljusstyrka och kontrast](../image-brightness-contrast/) eller granska GPU-texturer i [DDS- och KTX2-visaren](../dds-ktx2-viewer/).
