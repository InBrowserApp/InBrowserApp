## Så exporterar du bokmärken till ett kalkylark

Öppna Bokmärkeshanteraren i Chrome och välj **Exportera bokmärken** i menyn. Öppna Favoriter i Edge och välj **Exportera favoriter**. Öppna bokmärkesbiblioteket i Firefox och använd **Importera och säkerhetskopiera** för att exportera bokmärken till HTML. Välj HTML, inte en JSON-säkerhetskopia från Firefox.

Släpp UTF-8-HTML-filen här, granska förhandsvisningen och ladda ner CSV-filen. Öppna den i Excel, Numbers eller Google Kalkylark för att sortera efter mapp eller hitta upprepade URL:er. Konverteraren läser filen lokalt utan att besöka sparade sidor eller ladda ikoner. CSV-filen kan innehålla privata länkar, så granska den innan du delar den.

## Vad innehåller CSV-filen?

Varje webbokmärke får en rad i ursprunglig ordning. Kolumnrubrikerna är `URL`, `Title`, `Folder` och `AddedUTC`. Ett bokmärke i mappen Standarder inuti Arbete får exempelvis sökvägen `Arbete/Standarder`. Länkar på toppnivå har tom mapp. Upprepade adresser finns kvar även om titlarna är lika.

I mappnamn ersätts `/` med `~1` och `~` med `~0`. Bokmärkesgeneratorn återställer tecknen med hjälp av den extra kolumnen `FolderEncoding`.

Konverteraren läser `ADD_DATE` som Unix-sekunder och skriver en UTC-tidsstämpel när den finns. Saknade datum lämnas tomma. Titlar och sökvägar som kan inleda kalkylbladsformler får en inledande apostrof.

## Vilka poster hoppas över?

Konverteraren accepterar HTTP- och HTTPS-länkar utan inbäddade inloggningsuppgifter. Bokmärkesprogram, lokala filer och webbläsarens inställningssidor hoppas över. Tomma mappar och avgränsare skapar inga rader. Filgränsen är 20 MiB. Stora exporter med långa upprepade sökvägar kan också överskrida utmatningsgränsen.

För att skapa en importfil efter redigering av kalkylarket, använd [HTML-generatorn för bokmärken](/sv/tools/bookmarks-html-generator/). För att samla länkar från en vanlig webbsida, använd [HTML-länkextraheraren](/sv/tools/html-link-extractor/).
