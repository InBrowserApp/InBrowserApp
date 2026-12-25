## Formules in een Excel-werkmap vinden

Kies een XLSX- of XLSM-bestand om celformules te tonen, inclusief die op verborgen werkbladen. Beperk de lijst tot één blad of zoek naar tekst zoals `SUM(`, `#REF!` of een celadres. De zoekopdracht vindt delen van de formule of het adres en volgt geen afhankelijkheden.

Als een budget bijvoorbeeld `1500` in `B4` toont, kun je nagaan of de cel `=SUM(B2:B3)` bevat. Een handmatig ingevoerd totaal verschijnt niet. Gebruik de [spreadsheetviewer](../xlsx-viewer/) om omliggende cellen te bekijken of [Excel-werkmappen vergelijken](../compare-excel-workbooks/) om wijzigingen tussen versies te controleren.

## Een formule kopiëren of treffers exporteren

Kopieer één formule met het voorste `=`. Plakken in een spreadsheet kan de formule uitvoeren, dus controleer die eerst. De CSV bevat alle treffers, ook onder de zichtbare lijst. Voor formuletekst wordt een apostrof geplaatst zodat je die als tekst kunt bekijken.

## Opgeslagen resultaten lezen

De werkmap blijft in je browser. De tool voert geen macro’s uit en herberekent geen formules. Opgeslagen resultaten kunnen ontbreken of verouderd zijn. Herbereken en bewaar de werkmap in Excel om ze te vernieuwen.

Formules gebruiken functienamen en scheidingstekens uit het bestand, die kunnen verschillen van je Excel-instellingen. Gedeelde formules worden gereconstrueerd; controleer daarom tekst tussen aanhalingstekens zoals `"Q1"` die op een celadres lijkt. Matrixformules verschijnen mogelijk alleen in de begincel. Gedefinieerde namen en regels voor voorwaardelijke opmaak zijn uitgesloten.
