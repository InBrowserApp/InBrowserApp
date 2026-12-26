## Så tar du bort accenter från latinska bokstäver

Klistra in en lista eller ett stycke och kopiera resultatet. Till exempel blir `Crème brûlée, São Paulo, Hà Nội` till `Creme brulee, Sao Paulo, Ha Noi`. Versaler, gemener, skiljetecken och radbrytningar bevaras. Konverteringen sker i webbläsaren.

Det kan hjälpa dig att jämföra namn i kalkylblad eller förbereda sökord för ett system som ignorerar accenter. Behåll den ursprungliga stavningen för visning. Olika ord som spanskans `año` och `ano` kan bli identiska, så kontrollera träffar innan du slår ihop poster.

## Varför förblir vissa bokstäver oförändrade?

Bokstäver som `ø` och `ł` delas inte upp i en grundbokstav och en accent i Unicode. Aktivera extra ersättningar för att ändra `Łódź` till `Lodz` och `Straße` till `Strasse`. Alternativet använder följande approximationer, inklusive versaler där det är tillämpligt.

```text
æ → ae   œ → oe   ß → ss   þ → th
ø → o    ł → l    đ → d    ð → d
ħ → h    ı → i
```

Dessa ersättningar garanterar inte ASCII-utdata. Andra skriftsystem och emojier förblir oförändrade. Använd [slug-generatorn](../slug-generator/) för en URL-del med gemener och avgränsare.

## Varför två identiska accenter kan lagras på olika sätt

Bokstaven `é` kan vara ett enda tecken eller ett `e` följt av en kombinerande akut accent. Verktyget använder kanonisk Unicode-dekomposition för att skilja accenter från latinska bokstäver och ta bort tecknen i båda skrivsätten. Prova [Unicode-normaliseraren](../unicode-normalizer/) för att jämföra kodpunkterna utan att förlora accenterna.
