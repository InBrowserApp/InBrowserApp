## Controleer je Google Shopping-feed vóór het uploaden

Open een productbestand voor Google Merchant Center of plak de inhoud ervan. De validator leest door tabs gescheiden tekst en XML voor Google in RSS- of Atom-indeling. Je kunt ook CSV-gegevens controleren voordat je ze opslaat als een door tabs gescheiden bestand voor Merchant Center. Kies **Voorbeeld proberen** om te zien hoe ontbrekende kenmerken en ongeldige links worden gemeld. Je bestand wordt in je browser verwerkt.

## Corrigeer kenmerken, prijzen, beschikbaarheid en links

Elk product heeft een unieke `id` en basiskenmerken nodig, zoals een titel, beschrijving, productlink, afbeeldingslink, prijs en beschikbaarheid. Gebruik Engelse kenmerknamen en zet underscores in namen zoals `image_link`. Het rapport vermeldt de rij in het werkblad of het XML-artikel en toont de product-ID als die aanwezig is.

Schrijf prijzen als `19.99 USD`, met een punt als decimaalteken en een valutacode van drie letters. Gebruik `in_stock`, `out_of_stock`, `preorder` of `backorder` voor de beschikbaarheid. Voeg `availability_date` toe voor artikelen die vooraf te bestellen zijn of op nalevering staan. Gebruik volledige HTTP- of HTTPS-links en codeer spaties in URL’s als `%20`.

## Controleer je gecorrigeerde feed opnieuw

Bewerk het oorspronkelijke bestand. Open het daarna opnieuw of plak de bijgewerkte gegevens en kies **Feed controleren**. Bij tekstbestanden is rij 1 de koprij. In XML volgt de nummering van artikelen de volgorde van producten in het bestand.

Deze controles beoordelen de inhoud van de feed en de opmaak van links. Merchant Center vergelijkt de feed ook met de productpagina’s en past regels toe voor je markt, categorie en account. Raadpleeg de [specificatie voor productgegevens van Google](https://support.google.com/merchants/answer/7052112?hl=en) voor die vereisten en aanvullende kenmerken.
