## Extrahera teckensnitt från en PDF

Välj en PDF för att hitta inbäddade teckensnittsprogram i sidresurser och nästlade formulär. Ladda ner en fil eller spara flera tillsammans som en ZIP-fil. Verktyget läser PDF-filen lokalt utan att installera eller rendera teckensnitten. Extrahera eller återanvänd bara ett teckensnitt när licensen och dina rättigheter tillåter det.

Två sidor kan till exempel referera till samma inbäddade teckensnitt. Du får en fil för den delade strömmen. Separata strömmar med samma teckensnittsnamn får olika numrerade filnamn så att de inte skriver över varandra i ZIP-filen.

## Vad betyder ett delmängdsprefix?

Ett namn som `ABCDEF+ExampleSans` tyder på en delmängd. Vid exporten kan endast de glyfer som behövs för att visa dokumentet ha sparats. Extraheringen återställer inte saknade bokstäver eller den ursprungliga teckenmappningen. Även en fil utan prefix kan vara ofullständig.

- **TrueType och OpenType** använder `.ttf` eller `.otf`. En PDF kan utelämna tabeller som datorprogram behöver. Granska en betrodd fil med [visaren för teckensnittsfiler](../font-file-viewer/).
- **CFF och Type 1** sparas som rådata i `.cff` och `.type1` för specialverktyg. De konverteras inte till OpenType eller paketeras om som PFB-filer.

## Varför saknas vissa teckensnitt?

En PDF kan hänvisa till teckensnitt på läsarens enhet, rita bokstäver som banor eller innehålla en skanning. Type 3-teckensnitt definierar glyfer med PDF-ritkommandon och har ingen separat teckensnittsfil. Kontrollera sidhänvisningar och inbäddning med [PDF-teckensnittskontrollen](../pdf-font-checker/). Använd [PDF-textextraheraren](../pdf-text-extractor/) för att kopiera ord i stället.

Extraheraren stöder okomprimerade och Flate-komprimerade teckensnittsströmmar. Den hoppar över kodningar som inte stöds och öppnar inte krypterade PDF-filer. Gränserna är 32 MiB per PDF, 2 000 sidor, 200 olika teckensnittsströmmar och totalt 64 MiB avkodade teckensnittsdata.
