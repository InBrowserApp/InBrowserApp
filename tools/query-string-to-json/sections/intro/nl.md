## URL-parameters naar JSON omzetten

Plak een querystring, een formulierbody gecodeerd als `application/x-www-form-urlencoded` of een volledige HTTP- of HTTPS-URL. Het resultaat wordt tijdens het typen bijgewerkt. Alleen de query wordt omgezet. Het pagina-adres en een eventueel fragment na `#` worden weggelaten. De omzetting gebeurt in je browser zonder de URL te openen of gegevens te uploaden.

Zo wordt `?q=C%2B%2B+guide&tag=web&tag=api&page=02` omgezet naar `{"q":"C++ guide","tag":["web","api"],"page":"02"}`. Dit is handig om een API-verzoek na te bootsen of een filter te controleren dat meerdere waarden accepteert.

- Een plusteken staat voor een spatie. Gebruik `%2B` voor een letterlijk plusteken, `%26` voor een ampersand binnen een waarde en `%23` voor een hekje. Waarden worden eenmaal met UTF-8 gedecodeerd.
- Een sleutel zonder waarde, zoals `flag` of `flag=`, levert een lege tekenreeks op. Getallen en booleans blijven tekst, zodat ID’s zoals `007` hun voorloopnullen behouden.
- Herhaalde sleutels vormen arrays in de volgorde waarin hun waarden voorkomen. Vierkante haken en punten maken deel uit van de sleutel. Zo levert `item[]=a&item[]=b` bijvoorbeeld `{"item[]":["a","b"]}` op.

## JSON terug naar een querystring omzetten

Gebruik ‘Richting omkeren’ om het resultaat in het invoerveld te plaatsen, of keer de richting om voordat je JSON plakt. Voer een plat object in zoals `{"active":true,"id":[7,8]}`. Het resultaat is `active=true&id=7&id=8` zonder voorafgaand vraagteken. Gebruik de [URL-builder](../url-parser-builder/) om het met een pagina-adres te combineren.

Arrays worden herhaalde parameters. Geneste objecten, null-waarden en lege arrays hebben geen eenduidige standaardweergave in formulieren. Kies vóór de omzetting het formaat dat je API verwacht. Gebruik voor een JSON-tekenreeks binnen één parameter de [URL-componentencoder](../url-component-encoder-decoder/).

## Wat verandert er bij een omzetting heen en terug?

Een enkele waarde wordt een tekenreeks, ook als die begon als een getal of array met één element. Waarden met dezelfde sleutel worden gegroepeerd en spaties worden als `+` geschreven. De schrijfwijze en volgorde van parameters kunnen veranderen. Bewaar de oorspronkelijke URL als een dienst een exacte overeenkomst vereist, bijvoorbeeld bij een ondertekende downloadlink.
