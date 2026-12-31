## Så flyttar du dina YouTube-prenumerationer till en RSS-läsare

Välj ”YouTube och YouTube Music” i Google Takeout. Välj prenumerationer i listan över data som ska ingå. Skapa exporten, ladda ner arkivet och packa upp det. Öppna `subscriptions.csv` här. Fil- och mappnamnen kan variera beroende på vilket språk du använder i kontot.

Använd den ursprungliga CSV-filen med kolumnerna för kanal-id, kanaladress och kanalnamn i den ordningen. Verktyget läser den uppackade filen lokalt. Det loggar inte in på ditt konto, laddar inte upp din lista och hämtar inga kanalsidor.

## Välj kanaler och ladda ner OPML

Alla giltiga kanaler är markerade från början. Sök på namn eller kanal-id och avmarkera de kanaler du vill utelämna. Om du bara vill exportera några få kanaler tömmer du sökfältet, avmarkerar alla träffar och markerar de kanaler du vill ha. Dina val finns kvar när du ändrar sökningen.

Ladda ner OPML-filen och använd importfunktionen i din RSS-läsare. Flödena ligger samlade i mappen ”YouTube”. I [OPML-redigeraren](../opml-editor/) kan du byta namn på flödena eller ändra hur de är ordnade. Om din läsare tar emot enskilda flödesadresser kan du kopiera de markerade adresserna, en per rad.

## Vad händer med dubbletter och kanaler som saknas?

Varje unikt kanal-id ger en flödesadress på formen `https://www.youtube.com/feeds/videos.xml?channel_id=CHANNEL_ID`. Verktyget behåller den första förekomsten av varje id, använder id:t som namn om kanalnamnet saknas och hoppar över rader utan giltigt id. Det kontrollerar inte om kanalen fortfarande är tillgänglig.

En OPML-fil innehåller en lista över prenumerationer men inga videor. Den ändrar inte ditt YouTube-konto. Använd [YouTube-visningshistorik till CSV](../youtube-watch-history-to-csv/) om du vill arbeta med listan över videor du har sett.
