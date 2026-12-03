## Så jämför du två Excel- eller CSV-filer med en nyckelkolumn

Öppna den äldre versionen som ursprunglig fil och den nyare som uppdaterad fil. Du kan jämföra två Excel-arbetsböcker, två CSV-filer eller en av varje. Om en arbetsbok har flera kalkylblad väljer du det blad du vill jämföra. Lägg kolumnrubrikerna på den första ifyllda raden i varje kalkylblad eller CSV-fil.

Välj en nyckelkolumn i varje fil, till exempel artikelnummer (SKU), ordernummer eller kund-ID. Nyckelkolumnerna kan ha olika rubriker. Varje rad behöver en unik, ifylld nyckel i sin fil. Nycklarna jämförs precis som de är skrivna. Därför är `0012` och `12` olika nycklar, och radordningen i filerna påverkar inte jämförelsen.

## Granska och exportera skillnaderna

En tillagd post finns bara i den uppdaterade filen. En borttagen post finns bara i den ursprungliga filen. För poster med samma nyckel visar rapporten det ursprungliga och det uppdaterade värdet för varje ändrat fält. Sammanfattningen räknar poster. Om tre fält ändras i samma post räknas den som en ändrad post.

Prova exempelprislistan för att se en prisändring, en utgången artikel och en ny produkt. Filtrera förhandsgranskningen efter typ av ändring eller ladda ner hela CSV-rapporten. Öppna rapporten i Excel, Google Kalkylark eller LibreOffice och filtrera efter ändring, nyckel eller kolumn.

## Vilka uppgifter jämförs

Fälten matchas efter kolumnrubrik. Ifyllda värden i en kolumn som bara finns i den ena versionen visas också i rapporten. För Excel-celler jämförs de visade värdena, inklusive sparade formelresultat. Använd samma enheter och talformat i båda versionerna för att få en konsekvent jämförelse. Filerna läses in lokalt i webbläsaren.
