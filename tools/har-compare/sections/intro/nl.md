## Netwerkactiviteit voor en na een release vergelijken

Vergelijk twee exports in het HTTP Archive-formaat (HAR) om te zien wat verandert wanneer je dezelfde pagina laadt of dezelfde actie uitvoert. Vind extra netwerkverzoeken na een release, spoor tragere API-aanroepen op of ga na of een nieuwe bron de hoeveelheid gegevens via het netwerk heeft verhoogd. Je browser leest beide opnamen lokaal.

## Twee HAR-bestanden opnemen

1. Open de ontwikkelaarstools van je browser en ga naar het paneel **Netwerk**. Wis de lijst met verzoeken en laad de pagina opnieuw of herhaal de actie die je wilt meten.
2. Exporteer het netwerklogboek als HAR-bestand. Gebruik in Chrome **HAR exporteren (opgeschoond)**.
3. Herhaal de opname na de wijziging met dezelfde cache-instellingen en netwerkbegrenzing. Laad de oorspronkelijke opname bij **Voor** en de tweede bij **Na**.

## De vergelijking lezen

Verzoeken worden gekoppeld op HTTP-methode en volledige URL, inclusief de queryreeks. Als hetzelfde verzoek meermaals voorkomt, wordt het eerste exemplaar gekoppeld aan het eerste in de andere opname, het tweede aan het tweede, enzovoort. Als de bestandsnaam of queryreeks van een bron verandert, zie je het nieuwe verzoek als toegevoegd en het oude als verwijderd.

Elke rij toont de duur, de overdrachtsgrootte van de reactie en de HTTP-status voor en na de wijziging. Gaat de duur van 120 ms naar 340 ms, dan zie je +220 ms. Sorteer op **Grootste toename in duur** om de sterkst vertraagde verzoeken bovenaan te zien. Met **Grootste toename in overdrachtsgrootte** zie je welke reacties het meest zijn gegroeid. Als de overdrachtsgrootte is vastgelegd, wordt die waarde gebruikt. Anders worden de geregistreerde groottes van de headers en body van de reactie opgeteld. Een streepje betekent dat de waarde ontbreekt of dat het verzoek niet in de opname voorkomt.

Verzoeken kunnen elkaar in de tijd overlappen. Vergelijk opnamen van dezelfde handeling en herhaal de meting als de cache, netwerkomstandigheden of verkeer op de achtergrond het verschil kunnen verklaren.
