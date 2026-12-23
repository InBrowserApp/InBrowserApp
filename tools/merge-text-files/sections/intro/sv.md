## Sammanfoga textfiler i ordning

Välj två eller fler filer eller släpp dem tillsammans här. Lägg till fler vid behov och flytta enskilda filer uppåt eller nedåt. Sortera efter namn för att placera `part2.txt` före `part10.txt`. Granska förhandsvisningen och ladda ner en UTF-8-fil. Originalen ändras inte.

## Vilken avgränsare ska jag använda?

- **Ny rad** börjar nästa fil på en ny rad. Om föregående text redan slutar med en radbrytning läggs ingen extra till. Det passar dagliga loggar eller listor.
- **Tom rad** lämnar minst en tom rad mellan avsnitt. Använd det för anteckningar eller Markdown-kapitel.
- **Ingen avgränsare** fogar ihop texten direkt. Filer med `sun` och `rise` blir till exempel `sunrise`.

Aktivera filnamn som rubriker för att identifiera varje avsnitts källa. Befintliga radbrytningar behålls. Nya använder LF. Med rubriker börjar varje rubrik på en egen rad även utan avgränsare.

## Textkodning och filgränser

Lägg till högst 100 filer på totalt 20 MiB. Använd UTF-8 eller UTF-16 med byteordningsmärke (BOM). Verktyget tar bort den inledande BOM-markeringen från varje fil och skriver UTF-8 utan BOM. För äldre kodningar, använd först [textkodningskonverteraren](/sv/tools/text-encoding-converter/).

Verktyget kombinerar ren text. För att behålla bara en rubrik när tabeller läggs ihop, använd [sammanfoga CSV-filer](/sv/tools/merge-csv-files/). För numrerade binära delar, använd [fildelaren och sammanfogaren](/sv/tools/file-splitter-joiner/).
