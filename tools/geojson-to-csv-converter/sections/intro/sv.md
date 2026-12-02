## Exportera en GeoJSON-attributtabell till CSV

Öppna en `.geojson`- eller `.json`-fil, eller klistra in ett GeoJSON-objekt av typen Feature eller FeatureCollection. Granska förhandsvisningen och ladda ned en CSV-fil i UTF-8 med en rad per objekt. Konverteraren använder nycklarna i `properties` som kolumner. Geometri och objekt-ID:n på den översta nivån visas i tabellen endast om samma uppgifter också finns i `properties`.

## Behåll kolumner och värden från alla objekt

Konverteraren tar med en kolumn även om attributet bara finns i vissa objekt. Värden som saknas eller är null blir tomma celler. Arrayer och objekt lagras som JSON-text i en enda cell. Textsträngar med kommatecken, citattecken eller radbrytningar omges av citattecken så att CSV-filen kan öppnas som en tabell. Alla siffror i långa numeriska identifierare bevaras i CSV-filen.

## Öppna CSV-filen i ett kalkylprogram eller GIS

Använd CSV-filen i Excel, LibreOffice, QGIS eller ett skript för databehandling. Importera kolumner med identifierare som text i kalkylprogrammet om du behöver bevara varje siffra. Förhandsvisningen visar de första raderna för en snabb kontroll. Filen skapas i din webbläsare och innehåller alla rader.

Om ett attributnamn eller textvärde ser ut som en kalkylbladsformel lägger CSV-exporten som standard till en apostrof före texten. Avmarkera **Behandla formler som text** för att exportera den ursprungliga texten.
