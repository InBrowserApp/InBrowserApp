## Så exporterar du spårade ändringar från Word till Excel

Välj en Word-fil (`.docx`) som fortfarande innehåller spårade ändringar. Sök efter ett namn, en formulering eller en ändringstyp. **Kopiera lista** kopierar träffarna som oformaterad text. **Ladda ned CSV** sparar alla träffar, även rader som du ännu inte har visat. Öppna CSV-filen i Excel för att sortera efter författare eller datum. Dokumentet ligger kvar oförändrat på enheten.

Om en granskare ersätter **30 dagar** med **45 dagar** i ett avtal kan Word registrera borttagningen av ”30 dagar” och infogningen av ”45 dagar” var för sig. Sök efter **dagar** så ser du båda posterna. Även flyttad text kan ge två poster, en på den ursprungliga platsen och en på den nya.

## Så läser du ändringslistan

Varje rad visar ett textavsnitt som Word har markerat som ändrat. Word kan dela upp en enda ändring i flera avsnitt. Författare och datum visas som de har sparats och kan saknas. Dokumentdelen är det interna filnamnet, till exempel `word/document.xml`. Styckena räknas från ett i varje del. Även tomma stycken och stycken i tabellceller räknas med. Numreringen är oberoende av sidnummer och listnumrering.

Verktyget läser brödtext, sidhuvuden, sidfötter, fotnoter och slutkommentarer. Formatering, strukturändringar som en borttagen tabellrad och kommentarer från granskare ingår inte. En tom lista är därför ingen garanti för att filen saknar ändringar. För att läsa granskarnas synpunkter kan du [extrahera kommentarer från Word](/sv/tools/word-comment-extractor/).

## Kan jag få tillbaka accepterade ändringar?

När du accepterar eller avvisar en ändring och sparar dokumentet tar Word vanligtvis bort uppgifterna om ändringen. Om du har båda utkasten kan du [jämföra Word-dokumenten](/sv/tools/compare-word-documents/) för att se skillnaderna i ordalydelse. Vill du dela en separat kopia kan du läsa om hur du [rensar Word-dokumentet](/sv/tools/word-document-cleaner/).

CSV-fält som kan tolkas som formler i ett kalkylblad kan få en inledande apostrof som skydd. Kontrollera filen innan du delar den. Den kan innehålla borttagen text och namn på granskare.
