## Så gör du om text till en JSON-sträng

Skriv eller klistra in text i fältet **Vanlig text**. Välj **Prova exempel** om du vill testa med en färdig text. I **JSON-sträng** visas hela värdet inom dubbla citattecken. Du kan klistra in det direkt efter en nyckel som `"message":`. Till exempel blir `Hon sa "Hej".` till `"Hon sa \"Hej\"."`. Med **Kopiera sträng** kopierar du värdet precis som det visas. Texten stannar i den här webbläsarfliken.

Ett dubbelt citattecken blir `\"`, ett omvänt snedstreck blir `\\`, en radbrytning blir `\n` och en tabb blir `\t`. Sökvägen `C:\notes\plan.txt` i Windows blir `"C:\\notes\\plan.txt"`. De dubbla omvända snedstrecken gör att det första `\n` i sökvägen inte tolkas som en radbrytning. Vanliga bokstäver och emojier kan stå kvar som de är i JSON.

## Så gör du om en JSON-sträng till vanlig text

Klistra in ett värde från en logg eller ett API-svar i **JSON-sträng**. Du kan ta med de omgivande dubbla citattecknen eller bara klistra in tecknen mellan dem. Både `"first\nsecond"` och `first\nsecond` ger två rader. Med **Kopiera text** kopierar du raderna utan de omgivande citattecknen.

Verktyget tolkar ett lager av escape-sekvenser i taget. Till exempel ger `"first\\nsecond"` en enda rad, `first\nsecond`, med ett omvänt snedstreck följt av bokstaven `n`. Om du får ett felmeddelande kan du leta efter en ofullständig escape-sekvens, en faktisk radbrytning eller ett dubbelt citattecken utan ett omvänt snedstreck framför. En Unicode-sekvens som `\u00E9` kräver fyra hexadecimala siffror.

## Så bäddar du in JSON som en sträng i ett annat JSON-dokument

Vissa API:er förväntar sig en sträng som innehåller ett helt JSON-dokument. Klistra in `{"id":42}` i **Vanlig text** för att få `"{\"id\":42}"`. Verktyget behandlar dokumentet som text och bevarar blanksteg, radbrytningar och talens skrivsätt. Verktyget varken validerar eller formaterar om det inbäddade dokumentet.

Använd [JSON-formaterare](/sv/tools/json-formatter/) för att kontrollera ett helt objekt eller en hel array och lägga till indrag. Med [Omvandlare för Unicode-escape-sekvenser](/sv/tools/unicode-escape-unescape/) kan du visa bokstäver som Unicode-kodpunkter, till exempel `U+00E9`.
