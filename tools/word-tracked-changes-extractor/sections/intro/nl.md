## Bijgehouden wijzigingen uit Word naar Excel exporteren

Kies een Word-bestand (`.docx`) dat nog bijgehouden wijzigingen bevat. Zoek op de naam van een revisor, een zinsnede of het soort wijziging. Met **Lijst kopiëren** kopieer je de resultaten als platte tekst. **CSV downloaden** slaat alle resultaten op, ook de rijen die je nog niet ziet. Open de CSV in Excel om de lijst op auteur of datum te sorteren. Je document blijft ongewijzigd op dit apparaat.

Stel dat een revisor in een contract **30 dagen** vervangt door **45 dagen**. Word kan het verwijderen van ‘30 dagen’ en het invoegen van ‘45 dagen’ apart vastleggen. Zoek op **dagen** om beide vermeldingen te zien. Ook een verplaatsing kan twee vermeldingen opleveren, één op de oude en één op de nieuwe plek.

## Wat staat er in de lijst?

Elke rij bevat een tekstfragment dat Word als wijziging heeft bijgehouden. Word kan één bewerking over meerdere fragmenten verdelen. De auteur en datum worden overgenomen uit het bestand en kunnen ontbreken. Het documentonderdeel is de interne bestandsnaam, bijvoorbeeld `word/document.xml`. In elk onderdeel begint de alineatelling bij één. Ook lege alinea’s en alinea’s in tabelcellen tellen mee. De telling staat los van pagina- en lijstnummers.

De tool leest de hoofdtekst, kop- en voetteksten, voetnoten en eindnoten. Opmaak, structurele wijzigingen zoals een verwijderde tabelrij en opmerkingen blijven buiten beschouwing. Een lege lijst betekent dus niet dat het bestand geen revisies bevat. Voor feedback van revisoren kun je [opmerkingen uit Word halen](/nl/tools/word-comment-extractor/).

## Kan ik geaccepteerde wijzigingen terughalen?

Als je een wijziging accepteert of weigert en het document opslaat, verwijdert Word meestal de bijbehorende revisiegegevens. Heb je beide versies, dan kun je de [Word-documenten vergelijken](/nl/tools/compare-word-documents/) om de tekstverschillen te zien. Wil je een aparte kopie delen, bekijk dan de opties om je [Word-document op te schonen](/nl/tools/word-document-cleaner/).

Een CSV-veld kan beginnen met een apostrof om te voorkomen dat een spreadsheetprogramma de inhoud als formule uitvoert. Controleer het bestand voordat je het deelt. Het kan verwijderde tekst en namen van revisoren bevatten.
