## Förhandsgranska ZPL-fraktetiketter före utskrift

ZPL (Zebra Programming Language) beskriver vad en termisk skrivare ska skriva ut, till exempel text, streckkoder och grafik. Öppna en `.zpl`- eller `.txt`-fil från ditt frakt- eller lagersystem, eller klistra in koden direkt. Välj **Läs in exempel** för att prova en fraktetikett på 4 × 6 tum. Webbläsaren bearbetar dina filer och etiketter på enheten.

## Ställ in etikettstorlek och skrivarupplösning

Ange etikettens bredd och höjd i tum eller millimeter, välj skrivarens upplösning och klicka på **Förhandsgranska etiketter**. En etikett på 4 × 6 tum vid 203 DPI motsvarar exempelvis 812 × 1 218 skrivarpunkter. Positioner i ZPL anges i punkter, så samma kod kan ta upp en annan yta vid 300 DPI.

Se till att streckkoder och text ryms inom etikettens vita yta. Om innehållet når någon kant, kontrollera den valda etikettstorleken och skrivarupplösningen och titta sedan på kommandon som `^FO` (fältets startpunkt), `^PW` (utskriftsbredd) och `^LL` (etikettlängd). Etiketter som använder teckensnitt, bilder eller mallar lagrade enbart på skrivaren kan se annorlunda ut i förhandsvisningen.

## Konvertera ZPL till PDF i etikettens storlek

Välj **Ladda ner PDF** när du har granskat förhandsvisningen. PDF-filen innehåller en sida per etikett med de fysiska mått du angav. Välj **Verklig storlek** eller **100 %** i utskriftsdialogen när du skriver ut PDF-filen för att behålla måtten. För filer med flera etiketter kan du bläddra igenom förhandsvisningen och kontrollera varje etikett före nedladdningen.
