## Controleer een Shopify-product-CSV vóór het importeren

Open de CSV die je wilt importeren of plak deze in **Product-CSV**. Kies **Nieuwe producten toevoegen** of **Bestaande producten bijwerken**. De controle geeft de rij in je spreadsheet aan en vertelt wat je moet aanpassen. Kies **Voorbeeld proberen** om een dubbele variant en een ongeldige prijs te zien. Je browser verwerkt de CSV.

## Corrigeer kolomkoppen en groepeer rijen met varianten

Voor nieuwe producten is de kolom `Title` verplicht. Als je varianten toevoegt of producten bijwerkt, heb je ook `URL handle` nodig. De controle herkent veelgebruikte oudere kolomkoppen zoals `Handle` en `Variant Price`. Gebruik de koppen uit je Shopify-export, scheid de kolommen met komma’s en sla het bestand op in UTF-8.

Zet alle rijen van een product bij elkaar en gebruik dezelfde handle. Zet de titel op de eerste rij en geef elke variant een eigen combinatie van optiewaarden. Een overhemd kan bijvoorbeeld een rij `Black` en een rij `Blue` hebben met dezelfde handle. Gebruik voor een extra afbeelding een rij met alleen de handle en de gegevens van de productafbeelding.

## Lees het rapport en controleer opnieuw

Zoek het opgegeven rijnummer op in je spreadsheet en tel de koprij als rij 1. Pas eerst de fouten aan en bekijk daarna de waarschuwingen die van je importinstellingen afhangen. Wijzig bijvoorbeeld een prijs van `$19.99` in `19.99`. Sla de aangepaste CSV op of plak deze en kies opnieuw **CSV controleren**.

Deze controle kijkt naar de inhoud van het bestand. Shopify controleert bij het importeren de winkelinstellingen, bestaande producten en varianten en de beschikbaarheid van afbeeldingen. In de beschrijving van de [CSV-indeling voor Shopify-producten](https://help.shopify.com/en/manual/products/import-export/using-csv) vind je de kolomdefinities en een voorbeeldexport.
