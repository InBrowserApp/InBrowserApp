## Gör ett kalkylblad till en Anki-kortlek

Kopiera två kolumner från Excel eller Google Kalkylark och klistra in dem här. Den första blir framsidan på varje kort och den andra baksidan. Du kan också öppna en UTF-8 CSV- eller TSV-fil. Om första raden innehåller kolumnnamn väljer du att hoppa över den.

Exempelvis skapar `Capital of Japan?,Tokyo` ett kort som frågar efter Japans huvudstad och visar Tokyo. I en kommaseparerad fil sätter du ett fält med komma inom dubbla citattecken, som `"Paris, France",Europe`. För en radbrytning i ett fält sätter du hela fältet inom citattecken. Kontrollera förhandsvisningen före nedladdning.

## Importera .apkg-filen

Namnge kortleken och ladda ner paketet. Öppna det i Anki eller välj Arkiv → Importera i Anki Desktop. Paketet innehåller ett grundläggande kort per datarad. Fram- och baksida är redan kopplade, så du behöver inte välja avgränsare i Anki.

Varje ny nedladdning skapar en separat uppsättning anteckningar. Import av nyskapade paket med samma innehåll kan skapa dubbletter. Konverteraren hanterar bara ren text. Den bäddar inte in media, renderar inte HTML och skapar inte omvända kort. Håll indata inom 256 KiB och 5000 kort.

Använd [CSV-redigeraren](../csv-editor/) för att välja två kolumner ur en större tabell. Prova [flashcard-skaparen](../flashcard-maker/) för att studera direkt i webbläsaren.
