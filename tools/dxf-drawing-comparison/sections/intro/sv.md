## Jämför två versioner av en DXF-ritning

Öppna eller släpp den tidigare ASCII-DXF-filen vid **Ursprunglig ritning** och den senare vid **Reviderad ritning**. Jämförelsen startar när båda filerna har valts. I exempelritningarna kan du se två versioner av en monteringsplatta där ett hål har flyttats och ett spår har lagts till. Båda ritningarna bearbetas på din enhet.

## Läs av skillnaderna i överlagringen

Tillagd geometri visas med grönt, borttagen geometri med streckade röda linjer och oförändrad geometri med grått. Dölj enskilda grupper för att lättare se ändringar som överlappar. Zooma in och dra för att granska detaljer, eller välj **Visa hela ritningen** för att se hela överlagringen igen. Under **Ändringar per lager** ser du var geometrin har ändrats. Antalen avser former och linjesegment som visas. Ett CAD-objekt kan ge flera linjesegment.

## Så passas ritningsversionerna ihop

Överlagringen använder modellutrymmets origo och ritningarnas koordinater. När båda filerna anger enheter tar jämförelsen hänsyn till enheternas skala. Om minst en av filerna saknar enhet jämförs koordinaterna utan omräkning, som om båda ritningarna hade samma enhet. När en del flyttas eller roteras visas den tidigare geometrin som borttagen och den nya som tillagd.

Jämförelsen omfattar synlig 2D-geometri i modellutrymmet som stöds, exempelvis linjer, kurvor, block, fyllningar och beteckningar som återges som konturer. Granska layouter i pappersutrymmet och externa referenser i ditt CAD-program. Öppna en enskild ritning i [DXF-visaren](../dxf-viewer/) eller konvertera en AutoCAD-ritning med [DWG till DXF-konverteraren](../dwg-to-dxf-converter/) före jämförelsen.
