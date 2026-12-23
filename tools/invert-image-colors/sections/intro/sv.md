## Invertera färger i en bild

Välj en stillbild i PNG, JPEG eller WebP, släpp den här eller klistra in en bild från urklipp. Jämför originalet med negativet och ladda ner den inverterade PNG-filen med ursprungliga pixelmått. Bearbetningen sker i webbläsaren.

Använd detta för att göra en mörk skärmbild ljus för utskrift, vända svartvit linjegrafik eller förhandsgranska ett skannat svartvitt negativ. Alla färger ändras. För att ändra en enda färg, använd [bildfärgsersättaren](/sv/tools/image-color-replacer/).

## Vad händer med varje pixel?

För varje röd, grön och blå kanal subtraheras 8-bitarsvärdet från 255. Svart blir vitt, rött blir cyan och `RGB(32, 100, 220)` blir `RGB(223, 155, 35)`. Bildens orientering förblir densamma.

Opaciteten är oförändrad. Helt genomskinliga områden förblir osynliga. Webbläsarens färgkonvertering och avrundning vid halvtransparenta kanter kan ändra RGB-värden något. PNG-filen innehåller de renderade pixlarna. Ursprungliga kamerametadata kopieras inte.

## Kan jag göra ett filmnegativ positivt?

Invertering av en monokrom skanning ger en positiv bild. Färgfilm har ofta en orange mask som enkel invertering inte kan korrigera. För en monokrom skanning med blekt svärta, justera [ljusstyrka och kontrast](/sv/tools/image-brightness-contrast/) efter inverteringen.

Använd filer på högst 64 MiB och 16 megapixlar, med högst 8192 pixlar per sida. För större filer, [ändra bildstorlek](/sv/tools/image-resizer/) först.
