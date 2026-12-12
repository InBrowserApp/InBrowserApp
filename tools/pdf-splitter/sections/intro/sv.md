## Dela en PDF i kapitel eller extrahera valda sidor

Öppna en PDF och välj **Dela efter bokmärken** för att dela upp en handbok, rapport eller bok med bokmärken i separata kapitelfiler. Använd **Sidintervall** eller sidrutnätet för att behålla bara några sidor. Båda metoderna körs lokalt i webbläsaren.

## Dela en PDF efter bokmärken

1. Välj **Dela efter bokmärken**. Börja med nivå 1 för huvudkapitlen. Om PDF-filen har nästlade bokmärken omfattar nivå 2 både kapitel och deras underavsnitt.
2. Kontrollera filnamn och sidintervall. Varje fil slutar precis innan nästa kapitel börjar. Siffror i början av filnamnen håller filerna i sidordning även när titlar upprepas.
3. Välj **Skapa ZIP** och sedan **Ladda ned ZIP** för att spara de separata PDF-filerna.

Om en rapport på 20 sidor exempelvis har kapitelbokmärken på sidorna 3, 8 och 15 innehåller ZIP-filen de inledande sidorna 1–2 och tre kapitel på sidorna 3–7, 8–14 och 15–20. Bokmärken på samma sida ger bara en delning. Ett bokmärke mitt på en sida startar kapitlet högst upp på den sidan.

Direktlänkar till sidor utanför respektive utdatafil tas bort när sidorna kopieras. En tryckt innehållsförteckning behöver inte ha PDF-bokmärken. Externa länkar och bokmärken utan sidmål hoppas över. För att ange egna kapitelstarter kan du lägga till bokmärken i [PDF-bokmärkesredigeraren](../pdf-bookmark-editor/) eller ange intervallen själv.

## Så fungerar sidintervall

Använd kommaseparerade sidnummer och inkluderande intervall. `1-3,5,8-10`
väljer sidorna 1, 2, 3, 5, 8, 9 och 10. En sida får bara förekomma en gång i
uttrycket, och fallande intervall som `7-4` avvisas så att utdataordningen
förblir tydlig och förutsägbar.

För en enda PDF som utdata kopieras de valda sidorna till ett nytt dokument i
den ordning som visas av intervalluttrycket. För flera PDF-filer som utdata
behåller "en fil per intervall" varje angivet segment tillsammans, medan "en fil
per sida" skapar en separat PDF för varje vald sida.

## Integritetsnoteringar

PDF-filen bearbetas lokalt i din webbläsare och laddas inte upp av det här
verktyget. Skapade nedladdningslänkar är tillfälliga objekt-URL:er som bara
finns i den aktuella fliken. Granska de resulterande filerna innan du delar dem,
eftersom kopierade sidor fortfarande kan innehålla inbäddad metadata,
anteckningar, formulärvärden eller dolt innehåll från originaldokumentet.

## Begränsningar

Krypterade, lösenordsskyddade eller skadade PDF-filer kanske inte kan öppnas i
webbläsarens PDF-bibliotek. Den här delaren kopierar sidor till nya PDF:er, men
den är inte ett visuellt maskningsverktyg och garanterar inte borttagning av all
dokumentmetadata. För juridisk maskning, åtgärdande av tillgänglighetsproblem
eller avancerad optimering, använd en särskild PDF-redigerare efter delningen.
