## Hitta säkerhetskopian av din Firefox-session

Om Firefox startar utan dina flikar kan du först prova **Historik → Återställ föregående session**. Om du har en säkerhetskopia och vill behålla dina nuvarande fönster kan du hämta ut de sparade adresserna som bokmärken. Verktyget läser filen du väljer och lämnar din Firefox-profil orörd.

Skriv `about:support` i Firefox på datorn och öppna profilmappen. Leta i `sessionstore-backups` efter filer som `recovery.jsonlz4`, `recovery.baklz4` och `previous.jsonlz4`. När Firefox är stängt kan även `sessionstore.jsonlz4` finnas i profilmappen. Kopiera filerna till en säker plats innan du startar om Firefox eftersom nyare sessioner kan skriva över säkerhetskopiorna.

## Vilka flikar kommer med?

Välj en av kopiorna eller en okomprimerad Firefox-session i JSON-format. Förhandsgranskningen visar upp till 20 flikar. Varje sparat fönster får en numrerad mapp, till exempel `Firefox 1`. Om du besökte A, B och C i samma flik och gick tillbaka till B visas bara B. Två flikar med B ger två bokmärken.

Exporten behåller HTTP- och HTTPS-länkar i flikarnas ordning. Interna sidor, lokala filer och webbadresser med inbäddade inloggningsuppgifter hoppas över. Stängda flikar, stängda fönster, privata fönster och övrig historik för varje flik utelämnas. HTML-filen kan inte återställa inloggningar, formulär eller flikgrupper.

## Öppna sidorna du hittade

Ladda ner `bookmarks.html`. Välj **Hantera bokmärken → Importera och säkerhetskopiera → Importera bokmärken från HTML** i Firefox. Importen lägger till bokmärken. Om du importerar två gånger får du dubbletter. Håll säkerhetskopian och HTML-filen privata eftersom sidtitlar och webbadresser kan innehålla personuppgifter.

En fil från `bookmarkbackups` innehåller sparade bokmärken i stället för öppna flikar. Använd [konverteraren för Firefox-bokmärken](/sv/tools/firefox-bookmarks-to-html-converter/) för den filen. Vill du ha länkarna i ett kalkylark kan du konvertera den nedladdade HTML-filen med [Bokmärken till CSV](/sv/tools/bookmarks-to-csv-converter/).
