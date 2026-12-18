## Beräkna en saknad kontrollsiffra

Välj format för det fullständiga numret. Klistra in en identifierare per rad, inklusive inledande nollor. Välj till exempel **GTIN-13 (EAN-13) / GLN** och ange `400638133393`. Kalkylatorn lägger till `1` och ger `4006381333931`. Ange hela numret för att kontrollera den sista siffran.

Ett nummer med 12 siffror kan vara en fullständig UPC-A eller de första 12 siffrorna i en EAN-13. Det valda formatet avgör beräkningen. Kontrollera blandade format var för sig.

## Vilket GS1-format ska jag välja?

- **GTIN-8 (EAN-8)**: 7 siffror och en kontrollsiffra. Komprimerad UPC-E följer andra regler.
- **GTIN-12 (UPC-A)**: 11 siffror och en kontrollsiffra.
- **GTIN-13 (EAN-13)** och **GLN**: 12 siffror och en kontrollsiffra. GLN identifierar en part eller plats.
- **GTIN-14**: 13 siffror och en kontrollsiffra, ofta för en låda med produkter.
- **SSCC**: 17 siffror och en kontrollsiffra för en logistikenhet, exempelvis en pall. Utelämna applikationsidentifieraren `(00)`.

## Så fungerar GS1-kontrollsiffran

Börja med siffran längst till höger **före** kontrollsiffran. Multiplicera växelvis med 3 och 1 och addera resultaten. För `400638133393` är summan 89. Lägg till 1 för att få 90, nästa multipel av tio. Om summan redan slutar på noll är kontrollsiffran 0.

Ett fel kan finnas var som helst. Jämför hela numret med källan innan du ändrar det. En giltig kontrollsiffra bevisar inte att GS1 har utfärdat numret eller att det tillhör ett visst företag.

Formatera målkolumnen som text när du klistrar in i ett kalkylblad, så att inledande nollor och långa nummer bevaras. Använd [streckkodsgeneratorn](/sv/tools/barcode-generator/) för att skapa en streckkod eller [GS1-streckkodsparsern](/sv/tools/gs1-barcode-parser/) för att dela upp skannade fält.
