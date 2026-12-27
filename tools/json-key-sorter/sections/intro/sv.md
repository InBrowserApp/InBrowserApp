## Sortera JSON-nycklar innan du jämför filer

Klistra in JSON eller öppna en UTF-8-fil. Nycklar sorteras som standard i stigande ordning. Välj fallande ordning för att vända jämförelsen i varje objekt. Kopiera det formaterade resultatet eller ladda ner en JSON-fil. Bearbetningen sker i webbläsaren.

Till exempel blir `{"z":2,"a":[{"y":1,"b":0},3]}` till `{"a":[{"b":0,"y":1},3],"z":2}` med indrag. Även objektet i arrayen sorteras. Talet `3` stannar på andra plats eftersom arrayens ordning kan ha betydelse.

Använd samma ordning för båda versionerna av en konfigurationsfil innan du använder [Text Diff](../text-diff/). Då blir ändrade värden lättare att upptäcka. Använd [JSON Formatter](../json-formatter/) om du bara vill ändra blanksteg.

## Hur jämförs egenskapsnamn?

Sorteraren jämför avkodade namn efter UTF-16-kodenheter och skiljer mellan stora och små bokstäver. I stigande ordning kommer `"10"` före `"2"` och `"Z"` före `"a"`. Ordningen är densamma oavsett gränssnittets språk. Strängar behåller sina escape-sekvenser och tal som `9007199254740993`, `-0` och `1.20e+3` behåller sin ursprungliga skrivning.

## Varför avvisades indata?

Dubbla namn kan göra att en JSON-läsare kastar bort ett värde. I samma objekt anger `"a"` och `"\u0061"` samma nyckel. Åtgärda dubbletter före sortering. Varje objekt i en array kan ändå ha en egen nyckel `"a"`.

Använd strikt JSON med dubbla citattecken. Vid kommentarer, avslutande kommatecken eller saknade citattecken, granska ändringarna som [JSON Repair](../json-repair/) föreslår. Gränserna är 1 MiB indata, 50 000 värden inklusive behållare, 64 nästlingsnivåer och 2 MiB formaterade utdata. Indrag kan göra djupt nästlade filer mycket större.
