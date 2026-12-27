## Google Keep-notities exporteren met Google Takeout

Deselecteer in Google Takeout alle producten, selecteer Keep en vraag een ZIP-export aan. Download het archief en open het hier. Je kunt ook afzonderlijke JSON-bestanden uit de uitgepakte Keep-map selecteren. De ZIP is de beste keuze als je notities afbeeldingen of spraakopnamen bevatten.

Zoek op titel om een notitie te controleren en kopieer daarna de Markdown of download één `.md`-bestand. Download de ZIP voor de hele selectie. Zoeken verandert alleen het voorbeeld. De bestanden worden lokaal in je browser verwerkt.

## Wat de Markdown bevat

Elke notitie krijgt een genummerde bestandsnaam zodat notities met dezelfde titel gescheiden blijven. De titel wordt een kop. Een afgevinkt item wordt `- [x] Inpakken` en een niet-afgevinkt item wordt `- [ ] Inpakken`. De checklist behoudt de volgorde uit de JSON-export. Labels, beschikbare datums in UTC en de status vastgezet of gearchiveerd staan in de YAML-frontmatter.

Gearchiveerde notities worden meegenomen. Notities in de prullenbak en onleesbare records worden overgeslagen. De converter gebruikt platte tekst en checklistgegevens. Rijke opmaak, herinneringen, bijdragers en deelrechten worden niet overgezet.

## De bestanden naar Obsidian verplaatsen

Pak de gedownloade ZIP uit in een map in je kluis. Laat de map `media` naast de Markdown-bestanden staan zodat relatieve links werken. Ondersteunde afbeeldingen en audio-opnamen moeten in dezelfde archiefmap staan als hun notitie. Een afzonderlijk JSON-bestand bevat verwijzingen naar bijlagen, maar niet de inhoud ervan.

Controleer de aantallen voordat je originelen verwijdert. Zoek ontbrekende bijlagen in de andere delen van je Takeout-export. Na het herindelen van mappen kun je de [Markdown Local Link Checker](../markdown-local-link-checker/) gebruiken of een notitie bekijken met de [Markdown-voorvertoner](../markdown-previewer/).
