## Kontrollera ditt Google Shopping-flöde före uppladdning

Öppna en produktfil för Google Merchant Center eller klistra in innehållet. Verktyget läser tabbseparerad text och XML-flöden för Google i RSS- eller Atom-format. Du kan också kontrollera CSV-data innan du sparar dem som en tabbseparerad fil för Merchant Center. Välj **Prova exempel** för att se hur saknade attribut och ogiltiga länkar visas. Filen behandlas i webbläsaren.

## Korrigera attribut, priser, tillgänglighet och länkar

Varje produkt behöver ett unikt `id` och grundläggande attribut som titel, beskrivning, produktlänk, bildlänk, pris och tillgänglighet. Använd engelska attributnamn och understreck i namn som `image_link`. Rapporten anger raden i kalkylbladet eller artikeln i XML-filen och visar produkt-ID om det finns.

Skriv priser som `19.99 USD`, med decimalpunkt och en valutakod med tre bokstäver. Ange `in_stock`, `out_of_stock`, `preorder` eller `backorder` för tillgänglighet. Lägg till `availability_date` för förbeställda eller restnoterade artiklar. Använd fullständiga HTTP- eller HTTPS-länkar och koda mellanslag i webbadresser som `%20`.

## Kontrollera det korrigerade flödet igen

Ändra originalfilen. Öppna den sedan igen eller klistra in de uppdaterade uppgifterna och välj **Kontrollera flödet**. I textfiler är rad 1 rubrikraden. I XML numreras artiklarna i den ordning som produkterna förekommer i filen.

Kontrollen granskar flödets innehåll och länkarnas format. Merchant Center jämför också flödet med produktsidorna och tillämpar regler för din marknad, kategori och ditt konto. Se [Googles produktdataspecifikation](https://support.google.com/merchants/answer/7052112?hl=en) för de kraven och fler attribut.
