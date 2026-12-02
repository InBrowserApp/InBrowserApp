## Konvertera en DWG-ritning till SVG

Välj **Öppna DWG-fil** eller släpp en `.dwg`-ritning i verktyget. Välj **Prova ett exempel** för att öppna ett fäste med kontur, hål, centrumlinjer och beteckningar. Förhandsgranska ritningen och välj **Ladda ner SVG** för att spara en vektorfil för en webbsida, ett dokument eller ett vektorprogram. Ritningen bearbetas på din enhet.

## Välj vilka lager som ska följa med

Använd **Lager** för att bara ta med de delar du behöver. Behåll till exempel konturen och hålen för en illustration. Lägg till centrumlinjer och beteckningar om du vill ha en ritning med förklarande markeringar. Varje valt lager exporteras till en egen namngiven vektorgrupp i SVG-filen.

## Behåll ritningens skala

Om en längdenhet som millimeter eller tum anges i DWG-filen skrivs de fysiska måtten i SVG-filen i millimeter. För filer utan angiven enhet används ritningens koordinater i SVG-filens viewBox. Förhandsvisningen anpassar ritningen till skärmen. SVG-filen har en liten marginal runt den valda geometrin.

## Vilka delar av en DWG-fil går att exportera?

Konverteraren läser vanlig 2D-geometri i modellutrymmet, till exempel linjer, polylinjer, bågar, cirklar och block, samt text där det stöds. Texten omvandlas till vektorkonturer med tillgängliga teckensnitt och kan därför se annorlunda ut än i originalet. För en layout i pappersutrymmet exporterar eller flyttar du först den geometri du behöver till modellutrymmet i ditt CAD-program. Bädda in externt refererade ritningar i DWG-filen före konverteringen. En DWG-fil som består av 3D-solider behöver först exporteras som en 2D-ritning.
