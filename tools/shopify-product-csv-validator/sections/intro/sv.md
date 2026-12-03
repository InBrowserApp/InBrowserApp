## Kontrollera produkt-CSV:n för Shopify innan du importerar

Öppna CSV-filen du vill importera eller klistra in den i **Produkt-CSV**. Välj **Lägg till nya produkter** eller **Uppdatera befintliga produkter**. Kontrollen visar vilken rad i kalkylbladet du behöver ändra och vad du ska rätta. Välj **Prova exempel** för att se en variant som förekommer två gånger och ett ogiltigt pris. CSV-filen behandlas i webbläsaren.

## Rätta kolumnrubriker och gruppera variantrader

Nya produkter behöver kolumnen `Title`. Om du lägger till varianter eller uppdaterar produkter behövs även `URL handle`. Kontrollen känner igen vanliga äldre kolumnrubriker som `Handle` och `Variant Price`. Behåll rubrikerna från Shopify-exporten, använd kommatecken mellan kolumnerna och spara filen med UTF-8-kodning.

Lägg alla rader för en produkt tillsammans och använd samma handle-värde på varje rad. Skriv produktnamnet på den första raden och ge varje variant en egen kombination av alternativvärden. En skjorta kan till exempel ha en rad med `Black` och en rad med `Blue` som delar samma handle-värde. Lägg till en rad med enbart handle-värdet och uppgifterna om produktbilden om du vill lägga till en bild.

## Läs rapporten och kontrollera igen

Gå till det angivna radnumret i kalkylbladet och räkna rubrikraden som rad 1. Rätta först felen och gå sedan igenom varningarna som beror på dina importinställningar. Ändra till exempel ett pris från `$19.99` till `19.99`. Spara eller klistra in den rättade CSV-filen och välj **Kontrollera CSV** igen.

Kontrollen gäller innehållet i filen. Shopify kontrollerar butiksinställningar, befintliga produkter och varianter samt om bilderna är tillgängliga vid importen. Se [Shopifys CSV-format för produkter](https://help.shopify.com/en/manual/products/import-export/using-csv) för kolumndefinitioner och ett exempel på en export.
