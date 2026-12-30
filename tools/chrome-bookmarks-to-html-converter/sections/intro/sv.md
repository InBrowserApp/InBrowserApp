## Gör en säkerhetskopia av webbläsaren till en importfil

Med en kopia av en gammal Chrome- eller Edge-profil kan du flytta bokmärken utan att öppna profilen. Välj en fil med namnet `Bookmarks` eller `Bookmarks.bak`, granska förhandsvisningen och ladda ner `bookmarks.html`. Konverteringen sker lokalt.

### Vilken fil ska jag välja?

- Arbeta med en kopia. I en Chromium-profilmapp som `Default` eller `Profile 1` letar du efter `Bookmarks` utan filändelse. Om webbläsaren körs hittar du profilsökvägen på `chrome://version` eller `edge://version`.
- Om `Bookmarks.bak` finns kan den innehålla en tidigare version. Öppna filerna var för sig och jämför dem. Det går bara att återställa länkar som finns kvar i den valda filen.
- En HTML-export kan importeras direkt. För en lista med webbadresser eller ett kalkylblad använder du [HTML-generatorn för bokmärken](../bookmarks-html-generator/).

### Importera HTML-filen

Öppna hanteraren för bokmärken eller favoriter i den nya webbläsaren. Välj att importera från en HTML-fil och välj filen du laddade ner. Två importer kan skapa dubbletter.

Mappstrukturen och länkarnas ordning bevaras. Samma länk i två mappar finns kvar i båda. Endast HTTP- och HTTPS-länkar tas med. Felaktiga poster, webbläsarkommandon, lokala filer och länkar med inbäddade användarnamn eller lösenord hoppas över. Förvara filen säkert eftersom titlar och webbadresser kan innehålla privata uppgifter. För granskning i ett kalkylblad kan du [konvertera bokmärken till CSV](../bookmarks-to-csv-converter/).
