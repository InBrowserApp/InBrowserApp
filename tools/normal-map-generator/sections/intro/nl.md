## Van een hoogtekaart naar een normal map

Kies een stilstaand PNG-, JPEG- of WebP-bestand of laad het voorbeeld met reliëftegels. Een hoogtekaart in grijstinten met lichte verhogingen werkt het best. Komt een groef in de render omhoog, keer dan de hoogte om. Pas de sterkte aan en bekijk het resultaat op ware grootte voordat je de PNG downloadt.

Een normal map verandert de belichting van een oppervlak zonder extra geometrie. De voegen in een bakstenen muur kunnen dieper lijken, terwijl de omtrek gelijk blijft. Bij een kleurenfoto bepaalt de helderheid de hoogte. Verf, schaduwen en reflecties kunnen ongewenst reliëf veroorzaken.

## OpenGL of DirectX?

Kies **OpenGL (+Y)** als de positieve richting van het groene kanaal naar boven wijst, zoals in Godot. Kies **DirectX (−Y)** voor de omgekeerde richting. Lijkt de belichting verticaal gespiegeld, wissel dan van formaat of keer groen om bij het importeren. Doe je beide, dan heffen ze elkaar op. Importeer de PNG als normal map of als niet-kleurgegevens zodat de renderer de kanalen als richtingen leest.

## Kleuren en randen

Een Sobelfilter meet de helling in een gebied van 3 × 3 pixels. De sterkte schaalt de hellingen voordat de vector wordt genormaliseerd. Rood, groen en blauw coderen X, Y en Z in de raakruimte (tangent space). Vlakke delen zijn blauwpaars met RGB-waarden `128, 128, 255`. De browser leest 8 bits per kanaal en behandelt transparantie als een laag op zwart. De PNG is volledig dekkend en behoudt de oorspronkelijke afmetingen.

Als de textuur al naadloos herhaalt, verbind je de randen om pixels van de overkant mee te nemen. Anders herhaalt het filter de dichtstbijzijnde randpixel. Pas vooraf [helderheid en contrast](../image-brightness-contrast/) aan of bekijk bestaande GPU-texturen met de [DDS- en KTX2-viewer](../dds-ktx2-viewer/).
