## Kontrollera PDF-filens utfall och slutformat före tryck

Öppna en PDF för tryck och ange minsta utfall enligt tryckeriets specifikationer. Verktyget mäter utfallet längs alla fyra kanter på varje sida och jämför slutformatets bredd och höjd med måtten på den första sidan med mätbara sidrutor. Slå på **Visa sidor att granska** för att hitta avvikande format, sidor där rutor för tryck saknas och kanter med för litet utfall. Välj en sida för att se måtten och en skiss över rutorna. PDF-filen stannar i webbläsaren.

## Vad betyder sidrutorna i en PDF?

**TrimBox** anger skärlinjen och bestämmer slutformatet. **BleedBox** är utfallets yttre gräns. **MediaBox** omfattar hela PDF-sidan, inklusive eventuella skärmärken och utrymme utanför utfallet. **CropBox** anger det område som normalt visas i en PDF-visare. Om TrimBox eller BleedBox saknas används CropBox. Om även CropBox saknas används MediaBox. Verktyget markerar dessa standardvärden så att du ser vilka rutor som uttryckligen angavs vid exporten.

## Så läser du av utfallet längs varje kant

Om en A4-TrimBox på 210 × 297 mm ligger mitt i en BleedBox på 216 × 303 mm blir utfallet 3 mm längs varje kant. Flyttar du någon av rutorna ändras utfallet längs kanterna även om rutornas mått är oförändrade. Jämför måtten för alla fyra kanter med tryckeriets krav. Skissen visar rutornas gränser. Öppna själva PDF-filen och kontrollera att bakgrunder och bilder når ut i utfallet där motivet ska tryckas ända fram till kanten.

Om en sida behöver rättas, ändra dokumentformatet eller utfallet i originalfilen, exportera PDF-filen på nytt med rutorna för tryck och kontrollera den nya filen.

[Adobe Acrobats verktyg för tryckproduktion](https://helpx.adobe.com/acrobat/using/print-production-tools-overview-acrobat.html)
