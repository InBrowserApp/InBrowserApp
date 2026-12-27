## Konvertera URL-parametrar till JSON

Klistra in en frågesträng, en formulärkropp kodad som `application/x-www-form-urlencoded` eller en fullständig HTTP- eller HTTPS-URL. Resultatet uppdateras medan du skriver. Endast frågan konverteras. Sidans adress och eventuella fragment efter `#` utelämnas. Konverteringen sker i webbläsaren utan att öppna URL:en eller ladda upp data.

Till exempel blir `?q=C%2B%2B+guide&tag=web&tag=api&page=02` till `{"q":"C++ guide","tag":["web","api"],"page":"02"}`. Det är användbart för att återskapa en API-förfrågan eller kontrollera ett filter som godtar flera värden.

- Ett plustecken står för ett blanksteg. Använd `%2B` för ett bokstavligt plustecken, `%26` för ett et-tecken inuti ett värde och `%23` för ett nummertecken. Värden avkodas en gång med UTF-8.
- En nyckel utan värde, som `flag` eller `flag=`, ger en tom sträng. Tal och booleska värden förblir text, så ID:n som `007` behåller sina inledande nollor.
- Upprepade nycklar bildar arrayer i den ordning värdena förekommer. Hakparenteser och punkter ingår i nyckeln. Till exempel ger `item[]=a&item[]=b` resultatet `{"item[]":["a","b"]}`.

## Konvertera JSON tillbaka till en frågesträng

Använd ”Byt riktning” för att placera resultatet i inmatningsfältet, eller byt riktning innan du klistrar in JSON. Ange ett platt objekt som `{"active":true,"id":[7,8]}`. Resultatet blir `active=true&id=7&id=8` utan inledande frågetecken. Använd [URL-byggaren](../url-parser-builder/) för att kombinera det med en sidas adress.

Arrayer blir upprepade parametrar. Nästlade objekt, nullvärden och tomma arrayer saknar en entydig standardrepresentation i formulär. Välj det format som ditt API förväntar sig innan du konverterar dem. För en JSON-sträng inuti en parameter kan du i stället använda [kodaren för URL-komponenter](../url-component-encoder-decoder/).

## Vad ändras vid en konvertering fram och tillbaka?

Ett enskilt värde blir en sträng även om det ursprungligen var ett tal eller en array med ett element. Värden med samma nyckel grupperas och blanksteg skrivs som `+`. Parametrarnas skrivsätt och ordning kan ändras. Behåll den ursprungliga URL:en om en tjänst kräver exakt överensstämmelse, till exempel för en signerad nedladdningslänk.
