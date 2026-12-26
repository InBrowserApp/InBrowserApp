## Så kontrollerar du om teckensnitt är inbäddade i en PDF

Välj en PDF för att se dess teckensnittsresurser. Kontrollera först posterna **Inte inbäddat**. Om tryckeriet kräver inbäddade teckensnitt öppnar du källdokumentet, väljer ett teckensnitt som tillåter inbäddning och exporterar PDF-filen igen med inbäddning aktiverad. Kontrollera den nya filen innan du skickar den.

Sök på teckensnittsnamn för att begränsa rapporten. Kopieringen omfattar alla träffar, även de som inte syns i listan. Sidnumreringen börjar på 1 och räknar med omslaget. Olika teckensnittsresurser kan ha samma namn men olika inbäddningsstatus.

## Vad betyder teckensnittsdetaljerna?

- **Inbäddat** betyder att PDF-filen innehåller en teckensnittsprogramström eller glyfdefinitioner för ett Type 3-teckensnitt. Det garanterar inte att varje glyf fungerar. Även ett standardteckensnitt som Helvetica kan ersättas om det inte är inbäddat.
- Ett **delmängdsprefix** som `ABCDEF+` i `ABCDEF+MyFont` tyder på att exporten bara inkluderade vissa glyfer. En delmängd kan vara inbäddad. Namnet visar inte i sig vilka glyfer som finns med.
- **ToUnicode** anger en uttrycklig mappning från teckenkoder till Unicode-text. Utan den kan kopiering ändå fungera via andra kodningar. Prova att [extrahera text](../pdf-text-extractor/) för att kontrollera resultatet.

## Varför kan listan skilja sig från den utskrivna sidan?

Kontrollen följer sidresurser och nästlade Form XObjects. En delad resurs kan listas på sidor där den aldrig ritas. Verktyget söker inte i annoteringars utseenden eller mönster. Skannade sidor och bokstäver som omvandlats till konturer kan sakna teckensnittsresurser helt.

Använd [PDF-kontrollen för utfall](../pdf-bleed-checker/) för skärmått eller [validera PDF/A](../validate-pdfa/) för arkiveringskrav. En teckensnittslista räcker inte för att bekräfta att filen är tryckklar eller uppfyller en standard.
