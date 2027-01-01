## Så exporterar du WordPress-inlägg till Markdown

Öppna **Verktyg → Exportera** i WordPress adminpanel. Välj allt innehåll, inlägg eller sidor och ladda ner exportfilen. WordPress kallar det här XML-formatet **WXR** (WordPress eXtended RSS). Om du får en ZIP-fil packar du upp den först och öppnar en XML-fil i taget. För stora webbplatser kan du exportera inlägg för ett datumintervall i taget.

Sök på titel för att förhandsgranska Markdown-källkoden för ett inlägg eller en sida. Kopiera texten, ladda ner en enskild `.md`-fil eller spara alla konverterade filer i en ZIP-fil. Sökningen filtrerar bara listan i förhandsgranskningen.

## Vad innehåller varje fil?

YAML-blocket överst innehåller titel, innehållstyp, ursprunglig slug, publiceringsdatum, kategorier och etiketter när uppgifterna finns. Ett inlägg med sluggen `river-walk` kan till exempel få filnamnet `1-river-walk.md`. Numret först i filnamnet skiljer filer med samma slug åt.

Rubriker, listor, betoningar, länkar och kod konverteras från det sparade innehållet. Rubriken `<h2>Rutt</h2>` blir `## Rutt`. Kontrollera kortkoder, anpassade block, tabeller och inbäddat innehåll manuellt. Verktyget kan varken köra WordPress-tillägg eller återskapa ett tema.

## Vad utelämnas ur ZIP-filen?

Bara publicerade inlägg och sidor utan lösenordsskydd tas med. Utkast, privata inlägg, bilagor och anpassade inläggstyper räknas som överhoppade objekt. Kommentarer, lösenord och anpassade fält utelämnas.

Bildlänkarna pekar fortfarande på de ursprungliga adresserna. Säkerhetskopiera mediefilerna separat innan du stänger webbplatsen. Granska Markdown-texten och länkarna innan du publicerar eller öppnar texten i ett program som läser in externa bilder. Använd [kontrollen av lokala Markdown-länkar](/sv/tools/markdown-local-link-checker/) när du har flyttat filer eller [HTML till Markdown-konverteraren](/sv/tools/html-to-markdown-converter/) för ett enskilt HTML-fragment.
