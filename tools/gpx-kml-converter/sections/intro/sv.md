## Konvertera GPX till KML för Google Earth

Öppna en GPX-fil från en GPS-enhet eller en ruttplanerare, eller klistra in filens XML. Verktyget omvandlar waypoints till punktmarkeringar och rutter till linjer. Spårsegmenten hålls åtskilda så att avbrott i inspelningen förblir synliga. Ett segment exporteras som ett Google Earth-spår med tidsdata om alla punkter har en tidsstämpel och antingen alla eller inga punkter har ett höjdvärde. Andra segment sparas som vanliga KML-linjer eller KML-punkter.

## Konvertera KML till GPX för en GPS-app

Öppna en KML-fil från Google Earth eller en annan kartapp. Punktmarkeringar blir GPX-waypoints. Linjer och Google Earth-spår blir GPX-spår. Ruttmarkeringar som verktyget lägger till gör att rutter kan återskapas när KML-filer från verktyget konverteras tillbaka. Ladda ned GPX-filen och öppna den i din ruttplanerare eller GPS-app. Om du har ett KMZ-arkiv, packa upp KML-filen innan du öppnar den.

## Vad behålls vid konverteringen?

Namn, koordinater, tillgängliga absoluta höjdvärden och tidsstämplar som stöds behålls. KML-höjder behålls i absolut höjdläge. I standardläget, i lägen där objekten fästs vid ytan och i relativa höjdlägen utelämnas höjderna i GPX-filen. Konverteringen av punkter och linjer utelämnar KML-polygoner, överlagringar och kartstilar. Enhetstillägg och metadata på filnivå i GPX utelämnas också. Konverteringen körs lokalt i webbläsaren i båda riktningarna.
