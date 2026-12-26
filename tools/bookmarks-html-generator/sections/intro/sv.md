## Gör om en URL-lista till bokmärken i webbläsaren

Klistra in en fullständig webbadress per rad eller öppna en UTF-8-kodad TXT-, CSV- eller TSV-fil. I en enkel lista används varje URL som bokmärkets titel. För att namnge länkar och ordna dem i mappar, kopiera en tabell från Excel eller Google Sheets inklusive rubrikraden.

### Konvertera CSV till bokmärken med mappar

Använd kolumnnamnen `URL`, `Title` och `Folder` i valfri ordning. Endast `URL` krävs. Separera kolumner med kommatecken, semikolon eller tabbar. I en kommaseparerad fil ska titlar som innehåller kommatecken omges av dubbla citattecken.

```csv
URL,Title,Folder
https://example.org/guide,"Guide, part 1",Work/Reading
https://example.org/news,News,Work
```

Detta skapar en mapp Work som innehåller News och en undermapp Reading med guiden. Använd `/` mellan mappnamn, upp till 20 nivåer. Lämna mappen tom för ett bokmärke på översta nivån. Identiska sökvägar delar mapp. Upprepade URL:er behålls så att samma resurs kan finnas i olika mappar.

### Importera den nedladdade HTML-filen

Granska överhoppade poster innan du laddar ner `bookmarks.html`. Endast fullständiga HTTP- och HTTPS-URL:er utan inbäddade inloggningsuppgifter godtas. Förhandsvisningen visar upp till 50 bokmärken. Den nedladdade filen innehåller alla godkända bokmärken i Netscape Bookmarks HTML-format.

Öppna bokmärkes- eller favorithanteraren i Chrome eller Edge på en dator och välj att importera från en HTML-fil. I Firefox öppnar du ”Hantera bokmärken”, sedan ”Importera och säkerhetskopiera” och ”Importera bokmärken från HTML”. En ny import kan skapa dubbletter.

För att samla adresser från anteckningar, [extrahera URL:er från text](/sv/tools/url-extractor/). Kontrollera ett kalkylblad före import genom att öppna [CSV-redigeraren](/sv/tools/csv-editor/).
