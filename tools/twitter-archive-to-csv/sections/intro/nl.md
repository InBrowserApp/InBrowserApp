## Je X-posts exporteren naar CSV

Vraag een kopie van je gegevens aan in de accountinstellingen van X (voorheen Twitter). Pak de ZIP uit op je apparaat zodra de download klaar is en open de map `data`. Kies `tweets.js` of de oudere `tweet.js`. Zie je ook bestanden zoals `tweets-part1.js`, selecteer die dan samen.

Bekijk maximaal tien posts en download de volledige CSV. Alleen geselecteerde postbestanden worden gelezen. De converter heeft je wachtwoord, privéberichten en mediamap niet nodig. Hij leest de JSON in de archieftoewijzing zonder JavaScript uit te voeren.

## Wat bevat elke rij?

Elke leesbare post wordt één rij. De eerste kolommen tonen UTC-tijd, gearchiveerde tekst, likes en reposts. Twee bestanden met 80 en 20 geldige posts leveren bijvoorbeeld **100 rijen** plus de kop op. Rijen volgen de bestandsselectie en daarna de archiefvolgorde. Herhaalde posts blijven behouden.

De CSV bevat indien beschikbaar ook post-ID en link, taal, antwoordgegevens, hashtags en uitgebreide weblinks. Aantallen gelden op de exportdatum. Korte links blijven zoals gearchiveerd. Mediabestanden en afzonderlijke bestanden voor lange posts ontbreken. Items zonder bruikbare ID of tekstveld worden als overgeslagen geteld.

## Lange ID’s behouden in Excel

Importeer het UTF-8-bestand als kommagescheiden gegevens. Stel de kolommen met post- en antwoord-ID vóór laden in op **Tekst**. Direct openen kan lange getallen afronden. Velden die een spreadsheetformule kunnen starten krijgen mogelijk een beschermende apostrof.

Gebruik de [CSV Editor](../csv-editor/) om rijen te filteren of de [CSV Column Redactor](../csv-column-redactor/) om gevoelige kolommen te verwijderen vóór delen. Controleer ook posttekst op persoonlijke gegevens.
