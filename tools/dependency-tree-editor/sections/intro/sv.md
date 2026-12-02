## Rita ett dependensträd för en mening

Utgå från exemplet eller skriv en mening med mellanslag mellan alla token, inklusive skiljetecknen. Välj **Använd token** för att börja en ny annotering. Varje rad motsvarar ett token. En pil går från huvudet till det beroende elementet och visar vad relationen heter. Trädet uppdateras när du redigerar raderna.

## Välj huvud och dependensrelation

I exemplet `She reads books .` är `reads` roten. Välj `reads` som huvud för `She` och ange `nsubj` för subjektsrelationen. Välj `reads` även som huvud för `books` och ange `obj` för objektsrelationen. Använd `punct` för skiljetecken. Ett fullständigt grundträd har en rot. Från alla andra token går det att nå roten genom att följa deras huvuden.

## Återanvänd ett dependensträd i CoNLL-U eller SVG

Välj **Importera CoNLL-U** för att klistra in en annoterad mening. Redigeraren uppdaterar kolumnerna `HEAD` och `DEPREL` på ordraderna och bevarar övriga fält och kommentarer i filen du laddar ner. Välj **Ladda ner CoNLL-U** för att återanvända annoteringen eller **Ladda ner SVG** för att lägga in diagrammet i ett övningsblad, en presentation eller ett dokument. [Formatguiden för Universal Dependencies](https://universaldependencies.org/format.html) beskriver de tio kolumnerna.
