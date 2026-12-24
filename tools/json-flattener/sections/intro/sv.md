## Platta ut JSON till nyckelsökvägar

Klistra in ett API-svar eller öppna en UTF-8-fil. **Platta ut** omvandlar nästlade fält till ett enda JSON-objekt. Till exempel blir `{"user":{"name":"Maya"},"tags":["web","app"]}` till `{"user.name":"Maya","tags[0]":"web","tags[1]":"app"}`. Det gör det lättare att jämföra fält eller redigera översättningsnycklar. Använd [JSON till CSV-konverteraren](/sv/tools/json-to-csv-converter/) för att placera poster i kalkylbladskolumner.

## Återställ objekt och arrayer

Välj **Återställ** för att bygga nästlad JSON från ett platt objekt, eller använd resultatet som indata för att vända konverteringen. En punkt skiljer objektnycklar. Arrayindex börjar på noll och står inom hakparenteser. En array på toppnivå använder sökvägar som `[0].name`. Sökvägen `items.0` avser en objektnyckel med namnet `0`, medan `items[0]` avser ett arrayelement.

Använd en citerad nyckel inom hakparenteser för en bokstavlig punkt, hakparentes eller ett tomt namn. Sökvägen `["a.b"]` representerar en nyckel. I JSON måste citattecknen escapes, som i `{"[\"a.b\"]":1}`. Stora tal, nullvärden, tomma objekt och arrayer bevaras. En tom rotarray förblir `[]`.

## Varför kan en konvertering misslyckas?

Varje platt värde måste vara en skalär, ett tomt objekt eller en tom array. Dubbla nycklar, saknade arrayindex och konflikter som `a` tillsammans med `a.b` avvisas för att undvika dataförlust. Använd [JSON-formateraren](/sv/tools/json-formatter/) för att granska indata. All bearbetning sker i webbläsaren. Indata och utdata är begränsade till 1 MiB vardera, 64 nivåer och 50 000 noder.
