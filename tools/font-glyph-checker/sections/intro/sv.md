## Kontrollera ett typsnitt med texten du ska använda

Hitta kinesiska tecken, japanska kana, accenter och symboler som saknas innan du godkänner ett provtryck eller publicerar ett webbtypsnitt. Öppna en TTF-, OTF-, WOFF- eller WOFF2-fil och klistra in den färdiga texten. Typsnittsfilen och texten läses i webbläsaren.

## Hitta och kopiera tecknen som saknas

Använd **Välj typsnittsfil** för att öppna den fil som faktiskt ska levereras, till exempel WOFF2-filen med den begränsade teckenuppsättning som används på din webbplats. Klistra in din text i **Text att kontrollera** eller välj **Infoga exempeltext** för att testa olika skriftsystem och symboler.

Resultatet listar varje tecken som saknas en gång och visar dess Unicode-kodpunkt och antal förekomster. Välj **Kopiera tecken som saknas** för att kontrollera dem i ett annat typsnitt eller dela listan med en formgivare. Om `漢` exempelvis förekommer två gånger och typsnittet saknar en motsvarighet för tecknet, visas `U+6F22` och två förekomster.

## Tolka teckentäckning och reservtypsnitt

Kontrollen slår upp Unicode-kodpunkterna i det valda typsnittets teckentabell. Blanksteg, kontrolltecken och tecken som normalt ignoreras, till exempel variationsväljare, hoppas över. En kombinerande accent kontrolleras som en egen kodpunkt när den förekommer separat i texten.

En webbläsare eller textredigerare kan visa ett tecken som saknas genom att använda ett reservtypsnitt. Använd rapporten för att hitta sådana luckor och granska sedan ett korrektur i det faktiska layoutformatet för att kontrollera ligaturer, emojisekvenser, varianter och andra effekter av teckenformningen.
