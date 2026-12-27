## Zo maak je een halftoonraster

Open een stilstaand PNG-, JPEG- of WebP-beeld of probeer de foto van Apollo 11. Begin met **12 px** tussen de punten en zwart op wit voor een kranteneffect. Voor een stripposter werkt donkerblauw op lichtgeel goed. Sterk contrast laat het onderwerp uitkomen.

Kies vóór het downloaden **Ware grootte**. In een verkleinde weergave kunnen punten grijs lijken of golvende strepen vormen (moiré). De PNG behoudt de oorspronkelijke pixelafmetingen. Bij de berekening van de gemiddelde inktdekking per vakje tellen transparante pixels als nul. De rasterpunt in dat vakje kan ze toch bedekken.

## Wat doet de puntafstand?

Bij een breedte van 1.200 px passen er 100 punten naast elkaar met 12 px afstand en 50 met 24 px. Een kleine afstand bewaart details in gezichten en letters. Een grote afstand maakt het raster van ver zichtbaar. Moet het beeld een bepaald formaat hebben? [Pas dan eerst de afmetingen aan](../image-resizer/).

De gemiddelde helderheid per vakje bepaalt hoe ver de inkt vanuit het midden uitloopt. Lichte vakjes laten meer papier zien. Bij middengrijs is ongeveer de helft bedekt. In diepe schaduwen kunnen punten elkaar raken. Aan de randen kunnen de kleuren mengen.

## Puntraster of dithering?

Rasterpunten verschillen in grootte en liggen op een vast rooster. [Zwart-witdithering](../image-dithering/) verdeelt zwarte en witte pixels om grijstinten na te bootsen op monochrome schermen. Voor vloeiende overgangen zonder punten kun je [een duotone-afbeelding maken](../duotone-image-generator/).

Je krijgt een ondoorzichtige PNG voor grafisch werk. De generator maakt geen aparte CMYK-drukplaten en stelt geen fysieke rasterfrequentie voor de drukpers in.
