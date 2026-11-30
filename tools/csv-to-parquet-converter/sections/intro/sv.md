## Så konverterar du CSV till Parquet

Släpp en UTF-8-kodad CSV-fil eller klicka på **Välj CSV-fil**. Konverteraren identifierar vanliga avgränsare som kommatecken, semikolon, tabbar och lodstreck. Välj avgränsare i menyn om den automatiska identifieringen ger fel resultat. Låt rubrikalternativet vara markerat om första raden innehåller kolumnnamn, och avmarkera det om raden innehåller data. Prova exempelfilen för att se hur konverteringen fungerar utan att öppna egna data.

Granska kolumntyperna och exempelvärdena och klicka sedan på **Ladda ned Parquet**. Du får en Apache Parquet-fil med Snappy-komprimering. Du kan köra frågor mot filen med DuckDB eller läsa in den i Python med pandas och PyArrow. Parquet lagrar data kolumnvis så att analysverktyg bara behöver läsa de kolumner som en fråga använder.

## Kolumntyper och inledande nollor

CSV lagrar värden som text. Konverteraren kontrollerar alla datarader och föreslår en Parquet-typ för varje kolumn. Typerna är text, 64-bitars heltal med tecken, tal med dubbel precision, booleska värden (`true` eller `false`) och datum i ISO-format (`YYYY-MM-DD`). Tomma fält och celler som saknas blir nullvärden. Du kan välja Text eller en annan tillgänglig typ som passar kolumnens värden.

Siffersträngar med inledande nollor sparas som text som standard. Behåll typen för postnummer, produktkoder och kund-ID:n så att `00123` förblir `00123`. Som heltal lagras värdet i stället som `123`. Tal med dubbel precision kan avrunda decimalvärden. Välj Text om du vill bevara decimalvärden precis som de står i CSV-filen.

## Lokal bearbetning och konvertering från Parquet till CSV

Filen läses in och konverteras i en bakgrundsprocess i webbläsaren. Inget laddas upp. Den maximala filstorleken beror på hur mycket minne webbläsaren har tillgång till. Följ länken till Parquet-visaren för att kontrollera schemat, bläddra bland raderna eller exportera hela Parquet-filen till CSV.
