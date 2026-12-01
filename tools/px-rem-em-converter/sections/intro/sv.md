## Omvandla mellan px, rem och em

Ändra ett av de tre fälten för att räkna om de andra två. Ange teckenstorlekarna från den stilmall du arbetar med. Värdet du ändrade senast ligger kvar när du ändrar en referensstorlek. Använd kopieringsknappen bredvid resultatet för att få en CSS-längd som `1.5rem`.

## Utgå från rotelementets teckenstorlek för rem

I de flesta CSS-deklarationer utgår `rem` från teckenstorleken för rotelementet, vanligtvis `html`. När rotelementets teckenstorlek är `16px` motsvarar `1rem` värdet `16px` och `24px` motsvarar `1.5rem`. Ange den beräknade teckenstorlek som sidans rotelement använder.

## Välj rätt teckenstorlek för em

När du anger `font-size` i `em` använder du den ärvda teckenstorleken som referens. För egenskaper som `padding` eller `margin` använder du elementets egen beräknade teckenstorlek. Med en referensstorlek på `20px` motsvarar `1.2em` värdet `24px`. Referensstorlekarna för em och rem kan skilja sig åt i samma layout.

## Kontrollera omvandlingsformeln

Dela med motsvarande referensstorlek för att omvandla från pixlar. Multiplicera med den storleken för att omvandla tillbaka till pixlar. En längd på `24px` blir till exempel `1.5rem` när rotelementets teckenstorlek är `16px` och `1.2em` när referensstorleken är `20px`. Här betyder `px` en CSS-pixel. Du kan använda bråktal och negativa eller positiva längdvärden om CSS-egenskapen tillåter dem.
