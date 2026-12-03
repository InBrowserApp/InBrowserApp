## Vad innehåller en GS1-streckkod?

En GS1-streckkod kan ge flera värden vid en enda skanning. Varje GS1-applikationsidentifierare (AI) anger vad som följer. I `(01)09521234543213(17)271231(10)LOT-204B(21)00042` står (01) för GTIN, (17) för utgångsdatumet i formatet ÅÅMMDD, (10) för parti- eller batchnumret och (21) för serienumret. Inledande nollor bevaras och varje fält visas på en egen rad.

## Klistra in text från skannern eller en GS1 Digital Link

Klistra in text från en skanning av en GS1-128-, GS1 DataMatrix- eller GS1 QR-kod, eller använd texten med parenteser som står under streckkoden. Du kan även tolka GS1 Digital Link-URL:er som `https://id.gs1.org/01/09521234543213/10/LOT-204B?17=271231` direkt i webbläsaren. Välj **Kopiera fält** om du vill spara de avlästa värdena i läsbar form.

## Kontrollera fältgränser och datum

I rådata från skannern behövs en gruppavgränsare efter ett värde med variabel längd, till exempel ett batchnummer, om ytterligare ett fält följer. Om skannern utelämnar tecknet kan du använda texten med parenteser eller konfigurera skannern så att den skickar avgränsaren. I rådata kan du också skriva `{GS}` som synlig gruppavgränsare. I [GS1:s referens för applikationsidentifierare](https://ref.gs1.org/ai/) beskrivs skillnaden mellan AI (15) för bäst före-datum och AI (17) för utgångsdatum.
