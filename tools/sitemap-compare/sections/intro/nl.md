## Controleren wat er in je sitemap is gewijzigd

Vergelijk XML-sitemaps van voor en na een herontwerp, CMS-migratie of wijziging aan je sitemapgenerator. Vind nieuwe URL’s, pagina’s die niet meer worden vermeld en adressen die meer dan eens in een van de bestanden staan. De vergelijking gebeurt in je browser met de bestanden of XML die je aanlevert.

## De oude en nieuwe bestanden vergelijken

Plak de oorspronkelijke XML bij **Voor** of kies daar **XML-bestand openen**. Voeg de nieuwere versie toe bij **Na** en kies **Sitemaps vergelijken**. Kies **Voorbeeld laden** om te zien hoe een nieuwe categorie, een verwijderde oude pagina en een URL die twee keer voorkomt worden weergegeven.

Vergelijk bij grote websites twee sitemapindexen om wijzigingen in de lijst met URL’s van onderliggende sitemaps te zien. Wil je individuele pagina’s controleren, open dan de bijbehorende onderliggende sitemap uit elke versie en vergelijk die twee bestanden.

## De verschillen tussen URL’s lezen

**Toegevoegd** en **Verwijderd** tonen de URL’s die maar in één versie staan. **In beide** toont de URL’s die in beide versies voorkomen. **Dubbele URL’s** geeft aan hoe vaak een URL in elk bestand voorkomt. Een URL kan dus in deze groep en in een andere staan. Filter op een deel van de URL en kies **URL’s kopiëren** om de gefilterde lijst in een spreadsheet of migratiechecklist te plakken.

De vergelijking leest de waarden van `<loc>` en vergelijkt de volledige tekst nadat witruimte aan het begin en einde is verwijderd. Een verschil in host, queryreeks of afsluitende slash telt als een andere URL. Wijzigingen aan `lastmod` of andere velden hebben geen invloed op de URL-groepen. Ontbreekt een URL in de nieuwe sitemap, ga dan na of dat de bedoeling is en controleer de gepubliceerde pagina afzonderlijk.
