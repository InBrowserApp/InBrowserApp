## Så konverterar du Blu-ray-undertexter från SUP eller PGS till SRT med OCR

1. Öppna en fristående `.sup`- eller `.pgs`-fil som exporterats från ett undertextspår på Blu-ray. Verktyget läser bilder och tidskoder på din enhet.
2. Välj språket i bilderna och sedan **Läs av text**. Webbläsaren laddar OCR-motorn och språkdata och bearbetar sedan bilderna lokalt.
3. Använd **Föregående**, **Nästa** eller **Gå till undertext** för att granska bilderna och rätta texterna en i taget. Välj **Ladda ned SRT** för att spara de granskade undertexterna med de ursprungliga visningstiderna.

## Varför behöver PGS-undertexter textigenkänning?

PGS lagrar varje undertext som en bitmappsbild. Orden syns i bilden. OCR läser av tecknen i varje bild så att de kan sparas som text i en SRT-fil. Kontrollera stavning, skiljetecken och radbrytningar, särskilt i text med ovanliga stilar, på skyltar och i för- eller eftertexter. Om OCR missar en undertext kan du skriva in den själv. När du kör OCR igen fylls tomma fält i och den befintliga texten behålls.

## Hur bevaras undertexternas visningstider?

Verktyget läser av när varje undertext visas och tas bort i källfilen. Dessa tider skrivs till SRT med millisekundprecision. Om en bild visas från `00:00:01,023` till `00:00:03,017` får den samma tidsintervall i den exporterade SRT-filen. Undertexter som saknar text eller sluttid utelämnas. SRT sparar text och tidskoder, så bildernas placering, färger och typografi går förlorade.
