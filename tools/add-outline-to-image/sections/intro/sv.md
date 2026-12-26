## Så lägger du till en vit kontur på en PNG

Släpp in en stillbild i PNG- eller WebP-format med transparent bakgrund. En vit kontur visas runt det frilagda motivet. Justera tjockleken från 1 till 64 pixlar och välj en färg eller ange en sexsiffrig hexkod. Ladda ner resultatet som PNG. Schackrutorna visar transparens och sparas inte.

Prova vitt på en logotyp för en mörk sida, eller använd en mörk kontur för att skilja en ljus produkt från en ljus bakgrund. Förhandsvisningen anpassas till skärmen. Den nedladdade bilden behåller pixlarnas ursprungliga storlek.

## Varför blir arbetsytan större?

Verktyget lägger till utrymme motsvarande konturens tjocklek på alla sidor, så att även en form som rör vid kanten får plats. En bild på 600 × 400 px med en kontur på 12 px blir **624 × 424 px**. Befintliga transparenta marginaler finns kvar. Använd först [Beskär transparenta kanter](../transparent-image-trimmer/) för att ta bort överflödigt utrymme.

## Vad händer med hål och mjuka kanter?

Pixlar med minst 50 % opacitet definierar formen. Ett enfärgat lager breder ut sig från formen i alla riktningar, med rundade hörn och en mjuk ytterkant. Originalbilden ligger ovanpå, så konturfärgen kan synas genom halvtransparenta områden. Smala mellanrum och hål kan slutas när tjockleken ökar. Använd en tunnare linje för att hålla bokstäver och små detaljer åtskilda.

En vit bakgrund är fortfarande en bakgrund. Börja med [bakgrundsborttagaren](../image-background-remover/) för ett foto utan transparens. Använd [Lägg till bildram](../add-border-to-image/) för en rektangulär ram runt hela bilden.

Verktyget fungerar i webbläsaren med stillbilder på upp till 6 megapixlar och 6000 pixlar per sida. Resultatet är en rasterbaserad PNG för digital användning eller utskrift. Det innehåller ingen vektorbaserad skärbana.
