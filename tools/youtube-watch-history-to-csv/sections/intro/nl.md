## YouTube-kijkgeschiedenis exporteren naar Excel

Selecteer in Google Takeout YouTube en YouTube Music en neem geschiedenis op. Kies JSON voor tijdstempels die makkelijker te sorteren zijn. Download en pak het archief uit. Kies in de geschiedenismap `watch-history.json` of `watch-history.html`. De bestandsnaam kan vertaald zijn. Gebruik kijkgeschiedenis, geen zoekgeschiedenis.

Controleer het voorbeeld en download de CSV. Importeer die in Excel als UTF-8 met een komma als scheidingsteken. Stel de ID- en tijdkolommen in als tekst om de oorspronkelijke waarden te behouden. Gebruik [CSV naar XLSX](../csv-to-xlsx-converter/) voor een Excel-werkmap.

## Wat stelt elke rij voor?

Elke vermelding met een herkende YouTube-videolink krijgt een rij in bestandsvolgorde. Heb je één video drie keer bekeken, dan krijg je drie rijen. Groepeer op `video_id` om herhalingen te tellen of op `channel` om veelvoorkomende kanalen te zien. Een vermelding vertelt niet hoelang je keek.

- `watched_at` behoudt de geëxporteerde tijd. JSON bevat meestal een UTC-tijdstempel. HTML kan een lokale datum en tijdzone tonen.
- `video` behoudt de gelinkte titel in HTML of de geregistreerde activiteitstekst in JSON, die een woord als ‘Bekeken’ kan bevatten. `video_url` behoudt de link.
- `channel` en `channel_url` blijven leeg als ze ontbreken. Vermeldingen zonder bruikbare videolink, waaronder sommige verwijderde video’s, worden overgeslagen.

## Voordat je de CSV deelt

De converter werkt lokaal en opent nooit links. Hij zet een apostrof voor mogelijke spreadsheetformules (`video_id = '-abcdefghij`). Titels en links kunnen nog steeds privé-interesses onthullen. Controleer het bestand vóór het delen in de [CSV-editor](../csv-editor/).
