## Omvandla text till binärkod och tillbaka

Skriv i valfritt fält. Text blir en följd av UTF-8-byte skrivna som nollor och ettor. Klistra in en binär sträng för att avkoda åt andra hållet. Använd **Ta bort mellanslag** för en sammanhängande sträng eller **Gruppera byte** för block om åtta bitar. Omvandlingen sker i webbläsaren.

Till exempel blir `Hi` till `01001000 01101001`. Den första byten är 72 decimalt, ASCII-koden för `H`. Den andra är 105, koden för `i`. Behåll inledande nollor så att varje byte har åtta bitar.

## Hur många bitar finns i ett tecken?

ASCII-tecken använder en byte vardera i UTF-8. Andra Unicode-tecken kan behöva fler. Till exempel blir `é` till `11000011 10101001` och `😀` tar fyra byte, eller 32 bitar. En synlig symbol kan också innehålla flera Unicode-kodpunkter.

Ett mellanslag i texten är data och blir `00100000`. Mellanslag, tabbar och radbrytningar i binärfältet är avgränsare och ignoreras vid avkodning. När du redigerar texten normaliseras radbrytningar med CRLF och CR till LF.

## Varför går en binär sträng inte att avkoda?

Kontrollera att antalet bitar är delbart med åtta och att byten bildar giltig UTF-8. Till exempel är `11111111` en fullständig byte men kan inte förekomma i UTF-8-text. Omvandlaren hanterar högst 65 536 byte åt gången.

För att omvandla ett tal som `72` till bas två, använd [omvandlaren för talsystem](/sv/tools/number-base-converter/). Här är texten `72` två tecken och ger därför `00110111 00110010`. För en kompaktare textrepresentation av byte, prova [Base64](/sv/tools/base64-encoder-decoder/).
