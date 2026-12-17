## Lägg till skugga på text

Välj en mjuk skugga, glöd eller staplad effekt. Skriv en rubrik och anpassa text- och bakgrundsfärgen till sidan. Förhandsvisningen använder färgerna, men **Kopiera CSS** kopierar bara `text-shadow`-deklarationen. Klistra in den i rubrikens CSS-regel.

`text-shadow: 0 3px 6px rgb(0 0 0 / 30%);` placerar en svart skugga 3 pixlar under bokstäverna, med 6 pixlars oskärperadie och 30 % opacitet. Den första förskjutningen flyttar åt höger och den andra nedåt. Negativa värden flyttar åt vänster eller uppåt. Noll oskärpa ger en skarp kant.

## Kombinera skuggor för glöd eller skarp kant

Lägg till upp till fyra lager och välj ett lager att redigera. Den första skuggan i den kommaseparerade listan visas framför de andra, bakom texten. Flytta ett lager framåt för att placera det närmare bokstäverna i ritordningen.

För glöd, sätt båda förskjutningarna till noll och kombinera en smal ljus skugga med en bredare mjukare. För staplad effekt, använd noll oskärpa och öka båda förskjutningarna för varje följande lager. Kontrollera läsbarheten i den storlek du tänker använda.

## Textskugga eller boxskugga?

`text-shadow` följer bokstäverna och har varken spridningsradie eller inset-alternativ. För den rektangulära ytan bakom texten, använd [CSS-boxskuggegeneratorn](/sv/tools/css-box-shadow-generator/).
