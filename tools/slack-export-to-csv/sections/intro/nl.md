## Slack-kanalen combineren in één spreadsheet

Open een Slack-workspace-export als ZIP om dagelijkse JSON-bestanden zoals `general/2024-01-01.json` te combineren. De map bepaalt het gesprek. Een map met privéberichten kan een ID tonen. Alleen gesprekken in je export zijn beschikbaar.

Je kunt ook dagelijkse JSON-bestanden samen selecteren. Voeg `users.json` of `org_users.json` uit dezelfde workspace toe om afzendernamen op te zoeken. Zonder map gebruikt de kanaalkolom de kanaal-ID van het bericht indien aanwezig, anders blijft die leeg. Controleer de afzender-ID als geen profiel overeenkomt.

## Antwoorden in een thread vinden

Elke rij is één bericht. Filter op kanaal en vergelijk `thread_ts` van een antwoord met `ts` van het bovenliggende bericht. Een antwoord met `thread_ts` van `1704067200.000100` hoort bijvoorbeeld bij het bericht met die tijdstempel in hetzelfde kanaal. Importeer beide kolommen als tekst in Excel om alle cijfers te behouden. De leesbare tijdkolom gebruikt UTC.

De CSV behoudt geëxporteerde tekst inclusief Slack-vermeldingscodes en beschikbare bestandsnamen. Botberichten en gedeelde bestanden zijn inbegrepen. Beheergebeurtenissen, bewerkings- en verwijderrecords, niet-ondersteunde subtypen en ongeldige items tellen als overgeslagen. Rijke opmaak en reacties worden niet gereconstrueerd. Rijen volgen bestandsvolgorde. Overlappende bestanden kunnen berichten herhalen.

## Voordat je de CSV deelt

De conversie gebeurt lokaal. Links en bijlagen worden niet geopend. De UTF-8-CSV plaatst een apostrof vóór mogelijke spreadsheetformules. Controleer berichttekst op privégegevens en verwijder identificaties met de [CSV-kolomredacteur](../csv-column-redactor/). Gebruik voor andere JSON-structuren de [JSON-naar-CSV-converter](../json-to-csv-converter/).
