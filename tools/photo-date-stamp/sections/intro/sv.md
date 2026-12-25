## Lägg till datumstämpel på foton

Välj en eller flera stillbilder i JPEG, PNG eller WebP. Förhandsvisningen använder varje fotos ursprungliga tagningsdatum när det finns. Välj hörn, textstorlek och färg och avgör om tiden ska visas. Växla mellan fotona och kontrollera att ansikten och viktiga detaljer syns.

Ladda ner valt foto eller hela gruppen som ZIP. Om en resa pågår i tre dagar kan du exempelvis behålla kamerans datum för varje foto och använda samma stil. För skanningar från en händelse kan du ange ett datum för hela gruppen.

## Varifrån kommer datumet?

Verktyget läser EXIF-fältet `DateTimeOriginal`. Kameravärdet `2024:06:15 18:30:12` kan visas som **2024-06-15 18:30**. Tiden följer kamerans klocka även om webbläsaren är i en annan tidszon. Om kameraklockan var fel, ändra datum eller tid före export.

Meddelandeappar och skärmbilder saknar ofta tagningsdatum. Filens ändringsdatum kan bara vara dagen den kopierades, så saknade datum lämnas tomma. Använd [EXIF-visaren](/sv/tools/exif-viewer/) för att granska ursprungliga metadata.

## Vad ändras i den nedladdade kopian?

Stämpeln blir en del av bildens pixlar. Originalet ändras inte. Kopian behåller visade mått och orientering. JPEG-foton kodas om som JPEG, vilket kan minska kvaliteten något. PNG och WebP ger PNG-kopior med bevarad transparens. Ursprungliga metadata kopieras inte. För namn, upphovsrättstext eller logotyp, använd [vattenstämpelverktyget](/sv/tools/image-watermark/).
