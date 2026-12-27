## Så skapar du en sömlös textur från ett foto

Välj en närbild av sten, sand, gräs eller papper med jämn belysning. Växla mellan **Original** och **Upprepad** för att jämföra en upprepning på 3 × 3 före och efter blandningen. Titta på skarvarna där fyra hörn möts. Använd **En ruta** för att kontrollera bilden du ska ladda ner.

Börja med 20 % överlappning. Öka den om en rak linje fortfarande syns tydligt. Minska den om detaljer ser dubbla ut. Verktyget blandar motstående kanter vågrätt och lodrätt, inklusive transparens. Det kan inte rikta in tegelrader, ta bort en stark skugga eller dölja ett tydligt föremål som upprepas i varje ruta. [Beskär bilden](../image-cropper/) först för att utesluta sådana detaljer.

## Varför är PNG-filen mindre än min bild?

Överlappningen använder en del av fotot två gånger. För ett foto på **1000 × 600 px** med 20 % delar vänster och höger kant en remsa på 200 px och över- och underkanten en remsa på 120 px. Den resulterande rutan är **800 × 480 px**. Varje överlappning avrundas till hela pixlar med minst tre pixlar.

## Använda din upprepningsbara textur

Nedladdningen innehåller en enda PNG-ruta i alla förhandsvisningslägen. För en webbakgrund anger du `background-repeat: repeat` i CSS. Använd upprepning på båda axlarna i ett 3D-material. För en höjdtextur i gråskala kan [normalmapgeneratorn](../normal-map-generator/) ansluta kanterna när den beräknar ytans detaljer.
