## Omvandla en textkolumn till en YAML-lista

Klistra in en kolumn med namn, produktkoder eller testdata, eller öppna en UTF-8-kodad TXT-fil. Standardläget skapar en YAML-sekvens med en sträng per icke-tom rad. Ordning, dubbletter och mellanslag på varje rad bevaras, även i båda ändarna.

Klistra till exempel in dessa tre rader.

```text
001
true
North: blue
```

En YAML-läsare ser tre strängar, motsvarande `["001", "true", "North: blue"]`. Konverteraren lägger till citattecken där det behövs så att inledande nollor bevaras, `true` förblir text och kolon inte skapar en nyckel. Du kan kopiera resultatet till en konfigurationsfil eller ladda ned det som `.yaml`.

## Håll ihop ett meddelande eller en mall

Välj alternativet för en enda sträng för en e-postmall, versionsinformation eller ett stycke. Hela indata blir ett YAML-värde. Tomma rader och den sista radbrytningen har betydelse. Radslut från Windows och äldre Mac-datorer normaliseras till LF i båda lägena.

## Vad händer om min text redan har nycklar?

Verktyget behandlar varje rad som data. Det härleder inte en konfigurationsstruktur från skiljetecken. För att bevara befintliga nycklar och värden kan du använda [JSON till YAML-konverteraren](/sv/tools/json-to-yaml-converter/), [TOML till YAML-konverteraren](/sv/tools/toml-to-yaml-converter/) eller [.env-konverteraren](/sv/tools/env-converter/).
