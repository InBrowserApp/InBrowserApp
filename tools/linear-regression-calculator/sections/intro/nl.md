## Een lijn bepalen voor gegevensparen

Plak twee spreadsheetkolommen in **X- en Y-gegevens**, met X eerst en Y daarna. Gebruik één paar per regel. Scheid de waarden met een tab, spatie of puntkomma. Laat de kolomkoppen weg. X is de voorspellende variabele en Y is de responsvariabele.

Het voorbeeld gebruikt de paren `(1, 3)`, `(2, 5)`, `(3, 7)` en `(4, 8)`. De kleinste-kwadratenlijn is `ŷ = 1,7x + 1,5`. De richtingscoëfficiënt van `1,7` betekent dat de geschatte Y met 1,7 eenheden stijgt als X met één eenheid toeneemt. Het snijpunt met de Y-as ligt op `1,5`, de geschatte waarde bij `X = 0`.

## De regressielijn en het spreidingsdiagram lezen

De gewone kleinste-kwadratenmethode kiest de lijn waarvoor de som van de gekwadrateerde verticale residuen zo klein mogelijk is. Een residu is de waargenomen Y-waarde min de geschatte waarde. Het spreidingsdiagram toont de waarnemingen en de regressielijn binnen het bereik van de gemeten X-waarden. Vergelijk de punten met de lijn om te zien hoe dicht ze erbij liggen.

R² is het aandeel van de waargenomen variatie in Y dat wordt verklaard door de regressielijn met een constante term. In het voorbeeld is R² ongeveer `0,98`. Als alle Y-waarden gelijk zijn, is de regressielijn horizontaal en is R² niet gedefinieerd. Als alle X-waarden gelijk zijn, bestaat er geen unieke regressielijn van deze vorm.

## Een Y-waarde voorspellen

Vul een **X-waarde** in om de bijbehorende waarde op de regressielijn te berekenen. Bij `X = 4` geeft het voorbeeld een voorspelde Y van `8,3`. De waargenomen waarde is `8`, dus het residu is `−0,3`. Een voorspelling buiten het bereik van de waargenomen X-waarden is extrapolatie en kan minder betrouwbaar zijn.
