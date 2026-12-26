## Afspeellijstpaden herstellen na verplaatsen

Een M3U-afspeellijst bevat bestandslocaties. Na het kopiëren van de lijst en media naar een ander apparaat kan deze verwijzen naar een station of map die niet meer bestaat. Open de lijst hier, kies het scheidingsteken van de nieuwe speler en controleer de gewijzigde paden voordat je het UTF-8-bestand `.m3u8` opslaat. Bewaar het origineel totdat je de nieuwe kopie hebt getest.

Een Windows-afspeellijst bevat bijvoorbeeld `D:\Audio\Field\Rain.flac`. Stel `D:\Audio` in als oorspronkelijke map, `/mnt/audio` als nieuwe map en `/` als scheidingsteken. De nieuwe regel is `/mnt/audio/Field/Rain.flac`. Een regel onder `D:\AudioBooks` blijft ongemoeid omdat de mapnaam volledig moet overeenkomen.

## Een M3U-afspeellijst verplaatsbaar maken

Vul alleen de oorspronkelijke map in om de lijst in de hoofdmap van de bibliotheek op te slaan. Het voorbeeld wordt met schuine strepen `./Field/Rain.flac`. Sla de lijst op naast de map `Field`. Je kunt nu de hele mappenstructuur samen verplaatsen als de speler relatieve paden vanaf de locatie van de lijst oplost.

Als beide mapvelden leeg zijn, wijzigt de converter scheidingstekens in alle lokale paden. Alleen schuine strepen wijzigen koppelt geen Windows-stationsletter aan een Linux-koppelpunt. De mapvergelijking is hoofdlettergevoelig en behandelt beide soorten schuine strepen als scheidingstekens. De converter lost `..` niet op en controleert niet of bestanden bestaan.

## Wat blijft in het bestand?

De converter behoudt opmerkingen, `#EXTINF`-nummerinformatie, lege regels, dubbele vermeldingen en de volgorde. URL’s, inclusief `file://`-adressen, blijven ongewijzigd. HLS-streamingmanifesten zijn uitgesloten. Er worden geen nummers gekopieerd, afgespeeld of opgehaald.

Gebruikt een ouder M3U-bestand een verouderde tekenset, sla het dan eerst als UTF-8 op met de [tekstcodering-converter](/nl/tools/text-encoding-converter/). Vergelijk het resultaat met relatieve paden uit de [bestandslijstgenerator](/nl/tools/file-list-generator/) om de nieuwe structuur te controleren.
