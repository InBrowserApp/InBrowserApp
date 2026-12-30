## Så tar du bort dubbletter av bokmärken

Exportera bokmärkena som en HTML-fil från bokmärkeshanteraren i Chrome, menyn Favoriter i Edge eller biblioteket i Firefox. Spara filen som säkerhetskopia. Öppna den här för att jämföra återkommande webbadresser och kontrollera titlar och mappar innan du laddar ner en ny fil.

Som standard behålls det första bokmärket med samma webbadress i varje mapp. Om du har sparat samma adress två gånger i **Läslista** och en gång i **Arbete** blir ett bokmärke kvar i varje mapp. Jämför du alla mappar tillsammans blir bara ett bokmärke kvar totalt. Första och sista förekomsten avgörs av ordningen i filen, oavsett när bokmärkena lades till.

## Vilka webbadresser räknas som dubbletter?

Verktyget avkodar HTML-entiteter och tar bort inledande och avslutande blanktecken innan det jämför hela adressen. Olika titlar kan leda till samma adress. Skillnader i stora och små bokstäver, protokoll, avslutande snedstreck, frågeparametrar eller fragment gör att länkarna behandlas som olika. Till exempel behålls både `https://example.org/guide#setup` och `https://example.org/guide#faq`.

Bara HTTP- och HTTPS-bokmärken utan inloggningsuppgifter i adressen stöds. Den nya filen behåller mappstrukturen, länkarnas ordning, titlarna och giltiga datum för när bokmärkena lades till. Bokmärkesskript, lokala filer, ikoner, taggar, beskrivningar och avgränsare utelämnas. Kontrollera hur många länkar som uteslutits innan du använder resultatet.

## Importera den rensade HTML-filen

Välj alternativet för att importera bokmärken från HTML i webbläsaren. Vid import läggs bokmärkena vanligtvis till bland dem du redan har. Prova i en separat profil innan du ändrar din ordinarie samling. Verktyget kan inte ändra eller ta bort bokmärken i webbläsaren.

Använd [Bokmärken till CSV](../bookmarks-to-csv-converter/) om du vill se bokmärkena i ett kalkylark. Med [HTML-generatorn för bokmärken](../bookmarks-html-generator/) skapar du en importfil från en lista med webbadresser.
