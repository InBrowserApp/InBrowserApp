## Dubbele rijen uit een CSV verwijderen

Plak een spreadsheetbereik of open een UTF-8-bestand. Controleer het scheidingsteken in het voorbeeld, vooral bij decimale komma’s. Pas de automatische detectie aan als kolommen verkeerd staan. Schakel **Eerste rij is een koprij** uit als het eerste record gegevens bevat. Lege regels worden overgeslagen, maar regeleinden tussen aanhalingstekens horen bij het veld.

**Hele rij** vergelijkt alle velden. Kies **Geselecteerde kolommen** en een bestelnummer of e-mailadres om herhaalde bestellingen of contacten te vinden. Meerdere kolommen vormen een gecombineerde sleutel, zoals bestelnummer en artikelcode. Is een geselecteerd veld leeg, dan blijft de rij apart behouden om verschillende records niet samen te voegen.

## Welk record behouden?

Stel dat de rijen `A7,Thee,2`, `B8,Koffie,1` en `A7,Thee,5` zijn. Als volledige rij zijn ze alle drie verschillend. Vergelijk je de eerste kolom en behoud je de laatste overeenkomst, dan blijven `B8,Koffie,1` en daarna `A7,Thee,5` over. De verwijderde weergave bevat `A7,Thee,2`. Laatste betekent laatste in de invoer; controleer de volgorde vóór updates.

De vergelijking is exact. Hoofdletters, spaties en voorloopnullen tellen mee. `007` en `7` blijven verschillend. Corrigeer inconsistente invoer vóór het vergelijken met de [CSV-editor](/nl/tools/csv-editor/).

## Controleren en exporteren

Wissel tussen behouden en verwijderde rijen om van elk de eerste tien te bekijken. Kopiëren en downloaden exporteren alle rijen van de actieve set in bronvolgorde, met hetzelfde scheidingsteken en optionele koprij. De aanhalingstekens kunnen veranderen. Formuleachtige tekst blijft behouden; importeer onbekende bestanden daarom als tekst in een spreadsheet.

De verwerking blijft in deze browser. De limiet is 256 KiB UTF-8-tekst, 100 kolommen en 50.000 cellen inclusief koprij. Om meerdere exports samen op te schonen, [voeg je eerst CSV-bestanden samen](/nl/tools/merge-csv-files/).
