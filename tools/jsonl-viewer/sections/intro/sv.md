## Vad är JSONL och NDJSON?

JSON Lines (JSONL) och radavgränsad JSON (NDJSON) lagrar ett fullständigt JSON-värde per rad. Program skriver vanligtvis ett objekt för varje loggpost, händelse eller exporterad rad. Arrayer, strängar, tal, booleska värden och `null` är också giltiga. Varje rad är fristående, så program kan läsa eller lägga till poster allt eftersom de kommer in. Därför är formatet vanligt i strukturerade loggar, händelseströmmar, databasexporter och datamängder för maskininlärning.

## Så öppnar och söker du i en JSONL-fil

Öppna en lokal `.jsonl`-, `.ndjson`-, `.log`- eller textfil, dra den till verktyget eller klistra in innehållet i källfältet. Visaren kontrollerar varje rad så snart innehållet är tillgängligt. Fäll ut en post för att se formaterad JSON eller kopiera originaltexten. Sökningen letar i fältnamn och värden så som de står i källan och gör ingen skillnad på stora och små bokstäver. De ursprungliga radnumren visas även när du söker eller byter sida.

Filer och inklistrad text bearbetas lokalt i webbläsaren.

## Så hittar och rättar du ogiltiga NDJSON-rader

Välj **Endast fel** för att se alla rader med fel. Fäll ut en rad för att se felmeddelandet från tolken och radens originaltext. Med radnumret hittar du samma ställe i din textredigerare. Giltiga poster går fortfarande att läsa medan du felsöker.

Vanliga orsaker är en ofullständig post, ett nyckelnamn utan citattecken, ett överflödigt kommatecken i slutet eller en post som har delats upp på flera rader. Använd UTF-8-text med ett värde per rad. Både LF och Windows-radslut (CRLF) fungerar. Tomma rader rapporteras som fel och filen får avslutas med en radbrytning. Valideraren kontrollerar JSON-syntaxen på varje rad. Posterna får innehålla olika fält och behöver inte följa ett JSON Schema.

## När passar JSON-formateraren?

Använd [JSON-formateraren](../json-formatter/) för ett enskilt JSON-dokument, till exempel ett formaterat API-svar eller en array med flera objekt. Använd den här visaren när varje rad är en egen post, utan kommatecken mellan raderna eller en omslutande array.
