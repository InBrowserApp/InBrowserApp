## Gjør et Markdown- eller HTML-manus om til en e-bok

Lim inn et utkast i Markdown eller HTML, eller åpne en UTF-8-kodet fil med endelsen `.md`, `.markdown`, `.html` eller `.htm`. Du kan angi tittel, forfatter og språk for boken. Velg **Konverter til EPUB**, og last deretter ned boken. Manuset blir på enheten din under hele konverteringen.

## Bruk overskrifter og legg inn bokopplysninger

Overskriftene på det øverste nivået som brukes i manuset, blir til kapitler. To Markdown-overskrifter som starter med `#`, gir for eksempel to kapitler. Underoverskrifter med `##` blir værende i hvert sitt kapittel. Teksten før den første kapitteloverskriften beholdes. EPUB-filen får en innholdsfortegnelse slik at leserne kan hoppe til hvert kapittel.

Hvis du lar tittelfeltet stå tomt, bruker verktøyet HTML-tittelen eller den første overskriften. Angi bokens språk med en språkkode som `en` eller `zh-CN`. I et HTML-dokument kan språket også angis med attributtet `lang`.

## Hva blir med i EPUB-filen?

EPUB-filen har flytende tekst som tilpasser seg skriftstørrelsen leseren velger, og skjermen teksten vises på. Vanlig tekstformatering, lister, tabeller, kodeblokker, lenker til eksisterende overskrifter og innebygde bilder som støttes, beholdes. Bilder som er angitt med en lokal filbane eller nettadresse, utelates sammen med egendefinerte stiler, skript og multimedia. Når et bilde utelates, beholdes den alternative teksten hvis den finnes.

Bruk [EPUB-leseren](/no/tools/epub-reader/) for å se over kapittelrekkefølgen og layouten. Sjekk bokens struktur i [EPUB-validatoren](/no/tools/epub-validator/) før du deler den.
