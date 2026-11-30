## Slå samman ICS-kalenderfiler

Lägg till en eller flera `.ics`-filer från Google Kalender, Apple Kalender, Outlook eller en annan kalenderapp. Kontrollera antalet poster i varje fil och ladda sedan ner en sammanslagen ICS-fil. Om appen exporterade ett ZIP-arkiv behöver du packa upp det innan du väljer kalenderfilerna. Prova exempelfilerna för att se hur en nyare version av en händelse ersätter en kopia från en äldre export.

## Så hanteras dubbletter och uppdateringar

Verktyget matchar händelser efter deras identifierare (UID). För återkommande händelser används även identifieraren för det ändrade tillfället. Versionen med högst revisionsnummer behålls. Om revisionsnumren är lika avgör den senaste ändringstiden eller tidsstämpeln. Om även de är lika behålls den första kopian i filordningen. Händelser med samma titel kan finnas kvar som egna poster. Ett ändrat tillfälle sparas som en separat post vid sidan av den återkommande serien.

## Bevara kalenderns datum och tider

Den nya kalendern behåller heldagshändelsernas datum, upprepningsregler, ändrade tillfällen, påminnelser och de inbäddade tidszonsdefinitioner som de sparade posterna använder. Om två poster som ska sparas använder motstridiga definitioner för samma tidszon behöver du ta bort en av de berörda filerna före nedladdningen. Då behåller händelserna sin lokala tid.

## Importera den sammanslagna kalendern

I Google Kalender använder du **Inställningar → Importera och exportera**. I Apple Kalender väljer du **Arkiv → Importera**. Öppna den sammanslagna kalendern i [Visare för ICS-kalenderfiler](../ics-calendar-viewer/) om du vill granska innehållet först. Verktyget skapar den sammanslagna kalendern som en separat fil på din enhet.
