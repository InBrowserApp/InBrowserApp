## Zo verwijder je dubbele bladwijzers

Exporteer je bladwijzers als HTML-bestand via Bladwijzerbeheer in Chrome, het menu Favorieten in Edge of de bibliotheek in Firefox. Bewaar de export als reservekopie. Open het bestand hier om dubbele URL’s te vergelijken en de titels en mappen te controleren voordat je een nieuw bestand downloadt.

Standaard blijft per map de eerste bladwijzer met dezelfde URL behouden. Heb je een URL twee keer in **Leeslijst** en één keer in **Werk** opgeslagen? Dan blijft er in elke map één exemplaar staan. Vergelijk je alle mappen samen, dan blijft er in totaal één exemplaar over. De volgorde in het bestand bepaalt wat de eerste en laatste vermelding is, ongeacht de datum waarop je de bladwijzer hebt toegevoegd.

## Welke URL’s gelden als duplicaten?

De tool decodeert HTML-entiteiten, verwijdert witruimte aan het begin en einde en vergelijkt vervolgens de volledige adressen. Verschillende titels kunnen naar dezelfde URL verwijzen. Bij verschillen in hoofdletters en kleine letters, protocol, schuine streep aan het einde, queryparameters of fragmenten blijven de links apart staan. Zo blijven `https://example.org/guide#setup` en `https://example.org/guide#faq` allebei behouden.

Alleen HTTP- en HTTPS-bladwijzers zonder inloggegevens in de URL worden ondersteund. Het nieuwe bestand behoudt de mappenstructuur, de volgorde van de links, de titels en geldige datums van toevoeging. Bookmarklets, lokale bestanden, pictogrammen, tags, beschrijvingen en scheidingslijnen worden weggelaten. Controleer hoeveel links zijn uitgesloten voordat je het bestand gebruikt.

## Het opgeschoonde HTML-bestand importeren

Kies in je browser de optie om bladwijzers uit een HTML-bestand te importeren. De browser voegt ze meestal toe aan de bestaande bladwijzers. Test de import in een apart profiel voordat je je eigen verzameling wijzigt. De tool kan geen bladwijzers in je browser wijzigen of verwijderen.

Wil je de bladwijzers in een spreadsheet bekijken? Gebruik dan [Bladwijzers naar CSV](../bookmarks-to-csv-converter/). Met de [HTML-generator voor bladwijzers](../bookmarks-html-generator/) maak je van een lijst met webadressen een importbestand.
