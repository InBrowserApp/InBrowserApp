## Kontrollera tillverkningsfilerna innan du beställer kretskort

Öppna zip-filen du tänker skicka till kretskortstillverkaren eller välj de enskilda Gerber- och Excellon-filerna tillsammans. Gerber-visaren lägger filerna ovanpå varandra i webbläsaren med de koordinater de exporterades med. Låt kortkonturen vara synlig och slå på eller av koppar, lödmask, märktryck och borrlager för att se hur de ligger i förhållande till varandra. Välj **Anpassa till vyn** för att se hela ritningen. Zooma sedan in och dra i vyn för att undersöka en lödyta eller ett monteringshål.

## Läs lagren tillsammans

- **Kortkontur** visar var kretskortet ska skäras ut. Jämför bredden och höjden med konstruktionen och kontrollera eventuella urtag innanför konturen.
- **Koppar och lödmask** visar kopparmönstret och öppningarna i lödmasken. Jämför lagren på samma sida för att kontrollera vilka lödytor som är frilagda.
- **Märktryck** visar märkning som komponentbeteckningar och polaritetssymboler. Visa det tillsammans med lödmasken för att se om något tryck ligger över frilagda lödytor.
- **Excellon-borrfiler** visar var hål och slitsar ska sitta. Kontrollera att viahålen ligger på sina anslutningsytor och monteringshålen på rätt plats. Välj **Spegla vyn** för att se den andra sidan med lagren i samma inbördes läge.

Prova exempelkortet för att se hur borrmarkeringar, koppar och kortkontur överlappar innan du öppnar dina egna filer.

## Exportera Gerber- och borrfiler med samma origo

Använd Extended Gerber (RS-274X eller X2) för lagerritningarna och Excellon för borrdata. Använd samma origo när du exporterar båda uppsättningarna från ditt kretskortsprogram. Om borrhålen ser förskjutna ut eller har fel skala, kontrollera exportens origo, måttenheterna och koordinatformatet. Öppna sedan de uppdaterade filerna igen. Decimalkoordinater i Excellon är entydiga även när filhuvudet inte anger ett format med fast antal siffror.

Använd vyn för att granska de exporterade lagren. Kör konstruktionsregelkontrollen i kretskortsprogrammet och använd tillverkarens kontroller för att se om kortet uppfyller tillverkningskraven.

[Arbetsflödet i KiCads Gerber-visare](https://docs.kicad.org/9.0/en/gerbview/gerbview.html) · [Ucamcos dokumentation om Gerber-formatet](https://www.ucamco.com/en/gerber)
