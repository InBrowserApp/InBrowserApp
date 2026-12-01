## Packa PNG-sprites i en texturatlas

Öppna **Packa sprites** och lägg till separata PNG-stillbilder. Bilderna kan ha olika storlekar. Verktyget placerar dem tätt i originalstorlek och behåller genomskinlighet och orientering. Ställ in **Mellanrum mellan sprites (px)** för att lämna utrymme mellan bilderna. Kontrollera förhandsvisningen och atlasens mått.

## Dela upp ett spriteark med rutnät eller koordinater

Öppna **Dela upp arket** och välj en PNG-atlas. Välj **Rutnät** för lika stora celler och ange antalet rader och kolumner. Ta med de mellanrum och den yttre marginal som eventuellt redan finns i bilden. Kontrollera bildrutornas konturer innan du sparar. Välj **Atlas-JSON** vid oregelbunden placering och lägg till filen med motsvarande koordinater, till exempel en fil skapad av det här verktyget. Verktyget stöder formatet JSON Hash för sprites utan rotation eller beskärning.

## Spara atlasen eller enskilda PNG-filer

Välj **Ladda ned atlasen som ZIP** för att få atlasens PNG-fil tillsammans med JSON-filen. JSON-filen innehåller koordinater och mått i pixlar, så att en kompatibel spelmotor kan hitta varje namngiven sprite. **Ladda ned sprites som ZIP** sparar en PNG-fil per bildruta. Filnamnen hämtas från JSON-filen eller följer rutnätets läsordning. Verktyget bearbetar statiska spriteark lokalt i webbläsaren.
