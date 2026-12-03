## Een geanimeerde LINE-sticker controleren

Kies een geanimeerde PNG om te zien aan welke eisen het bestand voldoet en welke waarden aandacht vragen. Kies **Animatie afspelen** om de sticker in beweging te zien en **Eerste frame tonen** om het stilstaande beeld te bekijken. De controles gebeuren in je browser.

## APNG-eisen voor geanimeerde LINE-stickers

- **Indeling en grootte.** Dien een geanimeerde `.png` van maximaal 1 MB in RGB of RGBA in. Het canvas van de sticker mag maximaal **320 × 270 px** zijn en minstens één zijde moet **270 px** of langer zijn. Een bestand van 320 × 240 px voldoet. Een bestand van 256 × 256 px is te klein.
- **Frames en afspeelduur.** Gebruik **5 tot 20 frames** en **1 tot 4 afspeelbeurten**. Elke afspeelbeurt moet precies 1, 2, 3 of 4 seconden duren. Alle afspeelbeurten samen mogen maximaal 4 seconden duren. Tien frames van elk 100 ms geven bijvoorbeeld één seconde per afspeelbeurt, dus vier seconden bij vier afspeelbeurten. Zorg dat minstens twee frames zichtbaar van elkaar verschillen.
- **Transparante achtergrond.** De controle zoekt naar volledig transparante pixels in elk weergegeven frame. Bekijk in het voorbeeld of het gebied rond de illustratie daadwerkelijk transparant is. LINE toont het eerste frame als stilstaand beeld in de stickerwinkel. Kies daarom een frame dat op zichzelf duidelijk is.

De controle geldt voor één stickerafbeelding. Raadpleeg de [richtlijnen van LINE Creators Market](https://creator.line.me/en/guideline/animationsticker/) en de [uitgebreide afspeelregels](https://creator.line.me/en/guideline/animationsticker/detail/) voor de hoofdafbeelding, het pictogram voor het chattabblad, de volledige stickerset en de beoordeling van de inhoud.

## Wat als het APNG-bestand nog groter is dan 1 MB?

Probeer de [APNG-compressor](/nl/tools/apng-compressor/) om de bestandsgrootte tot minder dan 1 MB te beperken met behoud van de pixels en de afspeelduur.

Vereenvoudig complexe effecten, verlopen of grote bewegende delen in je animatieprogramma. Probeer minder frames te gebruiken met behoud van minstens vijf frames. Pas de frameduur aan zodat de totale afspeelduur aan de eisen blijft voldoen. Exporteer in RGB of RGBA met een transparante achtergrond en voer de controle opnieuw uit. Begin je met een GIF, gebruik dan de [GIF naar APNG converter](/nl/tools/gif-to-apng-converter/). Gebruik de [APNG-maker](/nl/tools/apng-maker/) als je al losse afbeeldingen voor de frames hebt.
