## Extrahera domäner ur en kolumn med URL:er

Klistra in en webbadress per rad från ett kalkylblad, en bokmärkeslista eller en rapport. Verktyget tar bort protokoll, inloggningsuppgifter, port, sökväg, frågesträng och fragment. Den första förekomsten av varje domän behålls i ursprunglig ordning. Kopiera resultatet till en ny kolumn eller ladda ner en ren textfil.

Exempelvis ger `https://shop.example.co.uk/cart?id=42` och `www.example.co.uk` ett resultat: `example.co.uk`. Om du behåller subdomäner får du i stället två värdnamn: `shop.example.co.uk` och `www.example.co.uk`. Stäng av borttagning av dubbletter för att behålla upprepade träffar.

## Vad räknas som en domän?

Standardresultatet är den registrerbara domänen, ibland kallad rotdomän. Den består av det publika suffixet och etiketten direkt till vänster om det. Om bara de två sista delarna av ett värdnamn användes skulle alla webbplatser under suffixet ge `co.uk`.

Den medföljande Public Suffix List innehåller även privata suffix. Därför förblir `alice.github.io` och `bob.github.io` separata webbplatser. Resultatet skrivs med små bokstäver. Internationella namn använder ASCII-[Punycode](/sv/tools/unicode-punycode-converter/): `bücher.de` blir `xn--bcher-kva.de`.

## Varför finns det färre resultat än inmatade rader?

Verktyget accepterar HTTP- och HTTPS-länkar, adresser som börjar med `//` och fristående värdnamn med valfri sökväg. Tomma rader, e-postadresser, IP-adresser, ogiltiga värdnamn, suffix utan webbplatsnamn och suffix som saknas i den medföljande listan hoppas över. Överhoppade rader lämnar ingen platshållare, även när dubbletter behålls. Bearbetningen sker i webbläsaren och kontrollerar inte om webbplatsen finns.

För länkar inuti stycken kan du först [extrahera URL:er ur text](/sv/tools/url-extractor/). Använd [HTML-länkextraktorn](/sv/tools/html-link-extractor/) för en sidas källkod.
