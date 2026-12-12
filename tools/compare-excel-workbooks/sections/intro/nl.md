## Twee Excel-werkmappen vergelijken

Kies het oudere bestand bij **Oorspronkelijke werkmap** en de nieuwere versie bij **Bijgewerkte werkmap**. De vergelijking begint automatisch. Werkbladen met dezelfde naam, inclusief verborgen bladen, worden gecontroleerd en cellen op hetzelfde adres vergeleken. Je kunt XLSX- en XLSM-bestanden gebruiken zonder ze te uploaden.

Filter het rapport op werkblad of type wijziging. Kies **Volledig CSV-rapport downloaden** om alle verschillen te exporteren, ook buiten de huidige filters. De CSV scheidt formules van opgeslagen waarden en zet een apostrof voor formuletekst, zodat spreadsheetprogramma’s die als tekst lezen.

## Een formulewijziging vinden bij hetzelfde totaal

Probeer het budgetvoorbeeld. In `Budget!B4` is de oorspronkelijke formule `=SUM(B2:B3)` en de bijgewerkte formule `=B2+B3`. Beide geven `1500`, maar de formule is gewijzigd. Blijft een formule gelijk terwijl het opgeslagen resultaat verandert, dan meldt het rapport een waardewijziging. Een cel met beide wijzigingen telt één keer mee, als formulewijziging.

Excel-bestanden kunnen een opgeslagen resultaat van de laatste berekening bevatten. Deze tool leest dat resultaat zonder formules opnieuw te berekenen. Ontbreekt een resultaat of is het verouderd, bereken en sla de werkmappen dan opnieuw op in Excel voordat je opnieuw vergelijkt. Wanneer Excel een formule eenmaal voor een celbereik opslaat, kan tekst zoals `"Q1"` in de formule worden aangezien voor een celverwijzing. Controleer onverwachte wijzigingen in deze gedeelde formules in Excel.

## Wat gebeurt er als rijen of werkbladen verschuiven?

De volgorde van werkbladen maakt niet uit. Een hernoemd werkblad verschijnt als een verwijderd en een toegevoegd blad. Elk wordt één keer vermeld. De tool vergelijkt alleen cellen op bladen die in beide bestanden staan. Door een rij in te voegen kunnen veel adressen veranderen. Gebruik bij een tabel die in beide bestanden anders is gesorteerd [Excel- en CSV-bestanden vergelijken](../compare-excel-csv/) om records op ID te koppelen.

## Wat omvat de vergelijking?

Het rapport vergelijkt opgeslagen waarden en hun typen, waaronder getallen en tekst, en formule-expressies. Aanhalingstekens onderscheiden tekst van getallen in het voorbeeld. Datums verschijnen als de onderliggende Excel-serienummers. Opmaak, grafieken, opmerkingen, macro’s, zichtbaarheid van bladen en indelingswijzigingen vallen buiten de vergelijking. Met een wachtwoord beveiligde bestanden moeten eerst worden ontgrendeld. Open een van beide versies in de [XLSX-viewer](../xlsx-viewer/) om de indeling te bekijken.
