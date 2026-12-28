## Jämför två JSON-språkfiler

Klistra in originaltexten i källfältet och den översatta texten i översättningsfältet eller öppna två JSON-filer i UTF-8. På små skärmar visas källan först. Rapporten uppdateras medan du redigerar. Välj en kategori för att begränsa listan och kopiera sedan alla matchande resultat, även de som ligger utanför de synliga raderna. Båda filerna stannar i webbläsaren.

## Hitta saknade översättningsnycklar

Om källan innehåller `{"menu":{"save":"Save"}}` och översättningen innehåller `{"menu":{}}` är den saknade sökvägen `$["menu"]["save"]`. En nyckel med namnet `menu.save` visas som `$["menu.save"]`. Stora och små bokstäver skiljs åt. Arrayer använder index från noll. Om en hel grupp saknas listas den en gång i rapporten.

En extra nyckel finns bara i översättningen. En tom översättning är en tom sträng eller en sträng med enbart blanktecken när källan innehåller text. Om en sträng ersätts med ett tal, objekt, en array eller `null` ändras dess typ. Dubblettnycklar i samma objekt måste rättas före jämförelsen.

## Kontrollera platshållare i översatta meddelanden

Om `Hello, {{name}}!` ändras till `Bonjour, {{nom}} !` ändras även variabeln som appen söker efter. Verktyget jämför enkla platshållare som `{{name}}`, `{count}` och `{0}`. De får flyttas, men namn, typ av klammerparenteser och antal förekomster måste stämma.

Vanliga ändringar i ordalydelsen ignoreras. Granska grammatik, pluralregler och komplexa ICU-meddelanden separat. Använd [JSON Diff Path](/sv/tools/json-diff-path/) för en fullständig jämförelse av värden. Använd [XLIFF- / PO-översättningskontrollen](/sv/tools/xliff-po-translation-checker/) för tvåspråkiga översättningsfiler.
