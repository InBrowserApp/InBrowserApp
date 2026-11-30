## Gör ett Markdown- eller HTML-manus till en e-bok

Klistra in ett utkast i Markdown eller HTML, eller öppna en UTF-8-kodad fil med ändelsen `.md`, `.markdown`, `.html` eller `.htm`. Ange bokens titel, författare och språk om du vill. Välj **Konvertera till EPUB** och ladda sedan ner boken. Manuset stannar på din enhet under hela konverteringen.

## Använd rubriker och ange bokuppgifter

Rubriker på den högsta nivå som används i manuset blir kapitel. Två Markdown-rubriker som börjar med `#` ger till exempel två kapitel. Underrubriker med `##` stannar kvar i respektive kapitel. Texten före den första kapitelrubriken behålls. EPUB-filen får en innehållsförteckning där läsaren kan hoppa direkt till varje kapitel.

Om du lämnar fältet för boktitel tomt använder konverteraren HTML-titeln eller den första rubriken. Ange bokens språk med en språktagg som `en` eller `zh-CN`. Ett HTML-dokument kan också ange språk med attributet `lang`.

## Vad följer med till EPUB?

EPUB-filen har flödande text som anpassar sig till läsarens valda teckenstorlek och skärm. Vanlig textformatering, listor, tabeller, kodblock, länkar till befintliga rubriker och inbäddade bilder som stöds finns kvar. Bilder som anges med en lokal sökväg eller webbadress utelämnas, liksom anpassade stilar, skript och multimedia. När en bild utelämnas behålls den alternativa texten om den finns.

Använd [EPUB-läsaren](/sv/tools/epub-reader/) för att granska kapitelordningen och layouten. Kontrollera bokens struktur med [EPUB-valideraren](/sv/tools/epub-validator/) innan du delar den.
