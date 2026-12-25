## Så delar du upp ett foto i separata bilder

Välj en stillbild i PNG-, JPEG- eller WebP-format, dra den till sidan eller klistra in en skärmbild. När du ändrar antalet rader eller kolumner uppdateras förhandsvisningen direkt. Du kan välja upp till 10 rader och 10 kolumner.

- **Panorama eller bildkarusell.** Med en rad och tre kolumner får du tre kvadrater med sidan 1 080 px av ett foto på 3 240 × 1 080 px.
- **Lång skärmbild.** Välj en kolumn och två rader för att skilja den övre halvan från den nedre.
- **Bildrutnät.** Välj tre rader och tre kolumner för att få nio bilder.

Välj en del för att se de exakta måtten i pixlar och hämta den som PNG. ZIP-filen innehåller alla delar, numrerade från vänster till höger på varje rad med början överst. Siffrorna och linjerna syns bara i förhandsvisningen.

## Vad händer om bildmåtten inte går jämnt upp i rutnätet?

Bilden behåller sin ursprungliga upplösning. Varje snitt går mellan två pixlar, så intilliggande delar kan skilja sig åt med en pixel. Om du delar upp ett 1 000 px brett foto i tre kolumner blir bredderna 333, 334 och 333 px. Ingen pixel längs kanterna försvinner eller förekommer i flera delar.

Vill du ha exakt lika stora delar kan du först använda [bildbeskäraren](/tools/image-cropper/). Välj en bredd som är delbar med antalet kolumner och en höjd som är delbar med antalet rader. För att plocka ut spelgrafik med mellanrum eller marginaler använder du [Skapa och dela upp spriteark](/tools/sprite-sheet-tool/).

## Bildkvalitet och integritet

Bilden stannar i din webbläsare. PNG behåller genomskinligheten och undviker ytterligare JPEG-komprimering. Filerna kan bli större än den ursprungliga JPEG-filen. Bilden du väljer får vara högst 50 MiB och 40 megapixlar. Mycket stora delar kan överskrida webbläsarens gräns för ritytans storlek. Med [Slå ihop bilder](/tools/image-combiner/) kan du göra en enda bild av flera separata bilder.
