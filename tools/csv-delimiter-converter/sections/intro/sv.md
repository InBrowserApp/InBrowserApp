## Byt avgränsare i en CSV-fil utan att dela upp celler

Klistra in en tabell eller öppna en CSV-, TSV- eller textfil. Kontrollera avgränsaren i originalet och antalet kolumner. Välj avgränsaren själv om filen innehåller decimalkomman eller flera olika skiljetecken. Det automatiska valet kan bli fel, särskilt om det bara finns en rad eller en kolumn. Verktyget tolkar TSV-filer som tabbseparerade om du inte väljer en annan avgränsare eller filen anger en annan.

Välj den avgränsare som programmet du ska importera till kräver. Med automatiskt val omvandlas kommaseparerad CSV till TSV. Om originalet använder tabbar, semikolon eller lodräta streck blir resultatet kommaseparerat. Kopiera den konverterade texten eller ladda ner filen. All bearbetning sker lokalt i din webbläsare.

## Byt semikolon mot kommatecken i en fil från Excel

Med vissa nationella inställningar används komma som decimaltecken och semikolon mellan kolumnerna. Raden `001;"Lee, Sam";12,50` blir till exempel `001,"Lee, Sam","12,50"` i kommaseparerad CSV. Namnet och priset ligger kvar i var sin cell. Om du manuellt ersätter alla kommatecken eller semikolon kan värdena ändras.

Verktyget behåller den första raden, tomma fält, tomma rader och radbrytningar i celler inom citattecken. Om ett dubbelt citattecken ingår i själva värdet i ett sådant fält skrivs det två gånger. Verktyget kan också sätta citattecken runt värden som innehåller andra vanliga avgränsare eller har blanksteg i början eller slutet. Tal, datum och formler behandlas som text under konverteringen.

## Kontrollera detta före import

Filer du laddar ner kodas i UTF-8. Om filen börjar med en Excel-anvisning som `sep=;` anger den vilken avgränsare som används i originalet. Anvisningen tas inte med i resultatet. Använd UTF-8 eller UTF-16 med byteordningsmärke (BOM) för filer du öppnar. Tabbseparerad text får citattecken enligt samma regler som CSV. Kontrollera därför att programmet du importerar till kan hantera fält inom citattecken.

Kalkylprogram kan ta bort inledande nollor eller beräkna formler när du öppnar textfiler. Importera identifierare som text och granska värden från okända källor innan du öppnar dem i ett kalkylprogram. Använd [CSV-redigerare](/sv/tools/csv-editor/) för att ändra enskilda celler, [CSV / TSV till XLSX-konverterare](/sv/tools/csv-to-xlsx-converter/) för att skapa en Excel-arbetsbok eller [Konvertera kommaseparerade listor](/sv/tools/comma-separated-list-converter/) för att arbeta med en enda lista.
