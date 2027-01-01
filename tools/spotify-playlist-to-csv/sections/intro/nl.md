## Spotify-playlists exporteren naar CSV

Log in bij Spotify en vraag in de privacyinstellingen onder **Je gegevens downloaden** het pakket **Accountgegevens** aan. Open het ZIP-bestand hier zodra de download klaarstaat. Heb je het al uitgepakt, selecteer dan alle playlistbestanden uit dezelfde download tegelijk, bijvoorbeeld `Playlist1.json` en `Playlist2.json`. Een openbare playlistlink of een bestand met je streaminggeschiedenis bevat niet de benodigde exportgegevens.

Kies alle playlists of één lijst en download het CSV-bestand. Het bevat de metadata van het moment van exporteren en geen audio. Er verandert niets in Spotify. De bestanden worden lokaal verwerkt. Controleer de namen van de playlists en de titels voordat je de spreadsheet deelt.

## Zo blijft de volgorde van de playlist bewaard

Elk item krijgt een eigen rij, ook als een nummer vaker voorkomt. Staat hetzelfde nummer op de eerste en vierde plaats, dan blijven beide posities in de CSV staan. Om na het sorteren de oorspronkelijke volgorde te herstellen, sorteer je numeriek op `playlist_number` en daarna op `position`. Het playlistnummer onderscheidt lijsten met dezelfde naam binnen deze conversie.

Het bestand bevat titels, artiesten of podcastnamen, albums, datums van toevoeging en Spotify-URI’s voor zover beschikbaar. Oudere exports en lokale nummers kunnen minder gegevens bevatten. Ontbrekende velden blijven leeg. Een onbekend item behoudt zijn positie en krijgt het type `unknown`. Lege playlists leveren geen rijen op. Bekijk wat je echt hebt afgespeeld met [Spotify-luistergeschiedenis naar CSV](/nl/tools/spotify-history-to-csv/).

## Het bestand openen in Excel of Google Spreadsheets

Worden de kolommen niet automatisch gescheiden, importeer het bestand dan als UTF-8 met een komma als scheidingsteken. Een apostrof beschermt tekst die de spreadsheet als formule zou kunnen uitvoeren. Groepeer op `spotify_uri` en laat lege waarden weg om te tellen hoe vaak een nummer in alle playlists voorkomt. Met [CSV naar XLSX](/nl/tools/csv-to-xlsx-converter/) sla je de gegevens op als werkmap.
