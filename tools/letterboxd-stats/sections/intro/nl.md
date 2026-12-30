## Je Letterboxd-statistieken bekijken

Exporteer je gegevens via de [gegevensinstellingen van Letterboxd](https://letterboxd.com/settings/data/). Pak het ZIP-bestand uit en open `diary.csv` in de hoofdmap. Het bestand blijft in je browser. Probeer de grafieken zonder account met het voorbeeld.

Kies een jaar voor alle twaalf maanden, ook die zonder kijkbeurten. Kopieer de samenvatting met aantallen en scores voor je filmdagboek. Titels en tags blijven weg.

## Wat telt als kijkbeurt?

Elke dagboekregel telt één keer. Twee films op zaterdag en een van beide nog eens op zondag leveren drie kijkbeurten op twee dagen op. Alleen `Yes` bij `Rewatch` telt als opnieuw bekeken.

De grafieken gebruiken `Watched Date` in het formaat `YYYY-MM-DD`. Heeft een spreadsheet de datums veranderd in bijvoorbeeld `03/04/21`? Kies of de maand of de dag vooraan staat. Jaartallen van twee cijfers vallen in 2000–2099. Open bij twijfel de originele CSV uit het ZIP-bestand. Een film van 31 december die je op 2 januari invoert, telt voor december. `Date` is de invoerdatum en `Year` het jaar van uitgave. Zonder geldige kijkdatum telt de kijkbeurt wel mee in het totaal, maar niet als extra kijkdag.

## Hoe wordt de gemiddelde score berekend?

Alleen halve tot vijf sterren in stappen van een halve ster tellen mee. Bij 4 sterren, 3½ sterren en een kijkbeurt zonder score is het gemiddelde van de twee scores 3,75. De verdeling toont hoe vaak je elke score gaf.

`watched.csv` en `ratings.csv` bevatten niet dezelfde kijkgeschiedenis. Gebruik voor een Netflix-export [Netflix-kijkstatistieken](../netflix-viewing-stats/).
