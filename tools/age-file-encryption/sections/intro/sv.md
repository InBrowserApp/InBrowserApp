## Kryptera en fil i age-format

Öppna **Kryptera** och välj en fil. Välj **Lösenfras** för att skydda den med en fras du kan komma ihåg, eller använd **Mottagarnas offentliga nycklar** för att kryptera den till någon med en age-nyckel. Ange en mottagare per rad eller välj en mottagarfil. Varje angiven mottagare kan dekryptera den resulterande `.age`-filen med sin egen hemliga nyckel. Välj sedan **Ladda ned fil**.

## Dekryptera en age-fil i webbläsaren

Öppna **Dekryptera** och välj en binär eller ASCII-armerad age-fil. Ange den ursprungliga lösenfrasen, eller välj **Hemlig nyckel** och ange nyckeln eller välj dess identitetsfil. Webbläsaren kontrollerar den krypterade filen innan resultatet görs tillgängligt. Eftersom age lagrar filinnehållet föreslås det dekrypterade filnamnet utifrån det valda namnet.

## Använd samma filer med age på kommandoraden

Verktyget stöder inbyggda offentliga `age1`-nycklar och hybrida `age1pq1`-nycklar samt motsvarande hemliga nycklar. Till exempel skapar `age -p -o report.pdf.age report.pdf` en lösenfraskrypterad fil och `age -d -i key.txt -o report.pdf report.pdf.age` öppnar en fil krypterad för mottagare. Filer med en arbetsfaktor för lösenfrasen över 18 kräver age på kommandoraden. Webbläsaren behandlar filen och inloggningsuppgifterna lokalt.
