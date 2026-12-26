## Kindle-markeringen en notities exporteren naar Markdown

Als je Kindle een bestand `My Clippings.txt` opslaat, verbind hem dan via USB en zoek in de map documents. Kopieer het bestand naar je computer en open het hier. De bestandsnaam kan per apparaattaal verschillen. Je kunt ook beginnen door enkele volledige vermeldingen te plakken.

Kies een boek of laat alle boeken geselecteerd. Kopieer de Markdown naar een notitie of sla het `.md`-bestand op in een Obsidian-kluis. Plak het resultaat in de [Markdown-voorvertoner](/nl/tools/markdown-previewer/) om de opmaak te controleren.

## Hoe vermeldingen worden gegroepeerd

Elk blok begint met de boekregel, gevolgd door een regel die met een streepje begint en meestal een locatie en datum bevat. Tien gelijktekens (`==========`) scheiden de vermeldingen. Een fragment met de titel `Field Notes (A. Reed)` en de tekst `Look for the tide line.` levert bijvoorbeeld de kop `## Field Notes (A. Reed)`, de oorspronkelijke metadata als lijstitem en het citaat `> Look for the tide line.` op.

De volledige boekregel, inclusief de auteur als die aanwezig is, bepaalt de groep. Boeken verschijnen in de volgorde waarin ze voor het eerst voorkomen. Binnen elk boek blijven de bestandsvolgorde, herhaalde vermeldingen en bladwijzers zonder tekst behouden. Metadata blijven in de oorspronkelijke taal, dus een andere apparaattaal vereist geen vertaling van datums of locaties.

## Waarom een markering kan ontbreken

Controleer eerst het bronbestand. Het kan ouder zijn dan je nieuwste markeringen of een melding over de fragmentlimiet van de uitgever bevatten. De converter leest alleen dit lokale bestand en kan ontbrekende tekst niet herstellen of je Amazon-account synchroniseren. Een als HTML geëxporteerd notitieboek of een CSV-tabel heeft een ander formaat.

Als een blok geen titel of metadataregel heeft, controleer dan de gemelde bloknummers in het oorspronkelijke bestand. Tel niet-lege blokken vanaf 1. Markdown-leestekens worden waar nodig geëscaped zodat tekst geen opmaak wordt. Controleer privénotities voordat je een bestand deelt of [naar PDF omzet](/nl/tools/markdown-to-pdf-converter/).
