## Skapa QR-koder från en lista eller ett kalkylark

Klistra in en länk, ett biljettnummer eller ett inventarienummer per rad. Om du vill namnge filerna kopierar du två kolumner samtidigt från Excel eller Google Kalkylark. Skriv filnamnet i den första kolumnen och det som ska visas när koden skannas i den andra. Utelämna rubrikraden. Tabben mellan cellerna skiljer filnamnet från värdet.

Om den första raden innehåller `Desk 7` och `https://example.org/7` får den första PNG-filen namnet `001-Desk 7.png`. När du skannar koden får du bara webbadressen. Om du klistrar in en enda kolumn med värden får filerna namn som `001.png`. Numreringen håller isär filer även om du anger samma namn flera gånger. Verktyget hoppar över tomma rader och ersätter tecken som kan orsaka problem i filnamn.

## Ska jag välja PNG eller SVG?

PNG-bilderna är 768 × 768 pixlar och passar bra i dokument och presentationer. Välj SVG om du vill ändra storlek på koderna inför utskrift utan att kanterna blir suddiga. Behåll den vita marginalen runt varje kod. Om du vill skriva ut ett ark med bildtexter kan du använda verktyget [Skapa streckkods- och QR-etiketter i bulk](/sv/tools/bulk-barcode-label-generator/).

## Kontrollera koderna innan du delar dem

QR-koderna är statiska. Webbläsaren kodar texten direkt utan att öppna länkar eller skapa omdirigeringar. Om du vill ändra adressen i en kod behöver du skapa en ny bild. Alla som har tillgång till bilden kan läsa innehållet.

För att begränsa minnesanvändningen kan du bearbeta högst 500 rader åt gången. Skriv varje värde på en egen rad utan tabbar i själva värdet. Med felkorrigeringsnivå M är gränsen 2 331 byte per kod. Tecken utanför ASCII kan ta flera byte vardera i UTF-8. Ju kortare värde, desto mindre tät blir koden. Testa några bilder i den storlek de ska skrivas ut i med verktyget [QR-kodläsare](/sv/tools/qr-code-reader/) innan du skriver ut alla koder.
