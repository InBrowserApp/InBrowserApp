## Twee kolommen regel voor regel combineren

Plak in elke kolom een lijst in dezelfde volgorde. De eerste regels worden samengevoegd, daarna de tweede regels, enzovoort. Zo kun je namen aan e-mailadressen koppelen, voor- en achternamen samenvoegen of labels aan productcodes toevoegen zonder spreadsheetformule.

Plak bijvoorbeeld deze productcodes en labels in afzonderlijke kolommen. Kies **Aangepast** en voer `-` in met aan beide kanten van het streepje een spatie.

| Eerste kolom | Tweede kolom | Gecombineerde tekst |
| ------------ | ------------ | ------------------- |
| A01          | Blue         | A01 - Blue          |
| A02          |              | A02 -               |
| A03          | Red          | A03 - Red           |

Door de lege regel blijft `Red` gekoppeld aan `A03`. Ook het tweede resultaat eindigt met het scheidingsteken, inclusief de laatste spatie.

## Wat gebeurt er als de lijsten niet even lang zijn?

De langste lijst bepaalt het aantal regels in het resultaat. Ontbrekende items blijven leeg en het scheidingsteken blijft op elke regel staan. Eén regeleinde aan het eind van een kolom sluit de laatste regel af. Elk extra regeleinde voegt een lege regel toe. Spaties en dubbele items blijven behouden.

Kies **Tab** om in twee spreadsheetkolommen te plakken, **Spatie** voor namen of **Geen** om codefragmenten direct samen te voegen. Gebruik **Kolommen omwisselen** om de volgorde om te keren. Kopieer het resultaat of download een UTF-8-tekstbestand. De waarden zijn gewone tekst; controleer niet-vertrouwde gegevens voordat je ze in een spreadsheet plakt die formules verwerkt.

## Als de volgorde van de rijen verschilt

Zijn de lijsten anders gesorteerd, dan kun je [CSV-bestanden op een overeenkomstige kolom samenvoegen](../join-csv-files/), zoals een product-ID. Gebruik de [generator voor lijstcombinaties](../list-combination-generator/) om elk item aan alle mogelijke opties te koppelen. Om hele documenten achter elkaar te plaatsen, kun je [tekstbestanden samenvoegen](../merge-text-files/).
