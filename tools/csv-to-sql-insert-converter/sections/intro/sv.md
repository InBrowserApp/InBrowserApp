## Omvandla CSV-poster till SQL INSERT-satser

Klistra in dina data eller öppna en lokal CSV- eller TSV-fil i UTF-8. Välj SQLite eller PostgreSQL, ange måltabellen och klicka på **Generera SQL**. Verktyget läser komma, semikolon och tabb som avgränsare. Välj avgränsaren själv om den automatiska identifieringen väljer fel. Förhandsgranska och kopiera de genererade `INSERT`-satserna eller ladda ner en `.sql`-fil. Omvandlingen sker i webbläsaren.

## Anpassa data till en befintlig databastabell

Ange tabellnamnet som det står i databasen. Med det valfria schemafältet kan du ange tabellens schema, till exempel `public` i PostgreSQL. Om den första CSV-posten innehåller kolumnnamn avgör de vilken kolumn varje fält hamnar i. Stäng av alternativet om filen saknar rubriker och lägg fälten i samma ordning som måltabellens kolumner. Alla dataposter bör ha lika många fält.

## Bevara textvärden och hantera tomma fält

Verktyget omger varje fält med enkla citattecken, även värden som `0012`, namn som `O'Connor` och text med radbrytningar. Datatyperna i måltabellens kolumner styr hur databasen lagrar värdena. I en textkolumn behåller `0012` sina inledande nollor. Tomma fält blir normalt tomma strängar. Aktivera **Skriv tomma fält som NULL** för att infoga SQL-`NULL` i stället.
