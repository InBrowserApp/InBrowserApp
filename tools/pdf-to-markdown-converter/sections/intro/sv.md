## Konvertera PDF till Markdown

Öppna en PDF med markerbar text. Konverteraren läser sidorna på din enhet och visar Markdown-källtexten. Kontrollera rubriker och listor och kopiera resultatet till dina anteckningar eller ladda ned en UTF-8-kodad `.md`-fil. Du kan granska formateringen i [Markdown-förhandsvisningen](../markdown-previewer/).

## Behåll sidhänvisningar i anteckningarna

Aktivera sidnummer för att infoga kommentarer som `<!-- page: 3 -->` före varje sida. De hjälper dig att hitta ett citat i originalet och är dolda i de flesta renderade Markdown-vyer. Stäng av alternativet för sammanhängande anteckningar. Det ändrar förhandsvisningen, texten i urklipp och den nedladdade filen.

## Vilka PDF-filer fungerar bäst?

Enspaltiga rapporter, handouts och artiklar med ett textlager fungerar bäst. Konverteraren uppskattar rubriker utifrån textstorlek, sammanfogar radbruten text och känner igen enkla punktlistor och numrerade listor. Markdown-tecken i källan skyddas med escape-tecken så att bokstavliga parenteser och asterisker förblir läsbara.

Spalter kan blandas, tabellceller löpa ihop och sidhuvuden eller sidfötter upprepas. Kontrollera detta mot originalet. För redigerbara rader och kolumner, prova [Extrahera PDF-tabeller](../extract-pdf-tables/). Bilder, diagram, inbäddade filer och visuell formatering utelämnas.

## Vad gör jag om en sida saknas?

En skanning kan innehålla endast en bild. Sidor utan extraherbar brödtext markeras. Använd först [PDF-OCR](../pdf-ocr/) för att lägga till ett sökbart lager och öppna sedan den resulterande PDF-filen här. För ren text utan Markdown-syntax, använd [PDF-textextraheraren](../pdf-text-extractor/).
