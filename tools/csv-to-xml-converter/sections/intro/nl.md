## CSV naar XML converteren

Plak een spreadsheetbereik of open een UTF-8 CSV- of TSV-bestand. Controleer het herkende scheidingsteken met het voorbeeld. Laat de koprij aan als de eerste rij kolomnamen bevat. Anders wordt de eerste rij data en heten de kolommen `column1`, `column2` enzovoort.

Het wortelelement omvat het document. Elke gegevensrij wordt een onderliggend element. Wijzig voor een productcatalogus `rows` in `catalog` en `row` in `product`. Met kop `sku,title` levert record `001,"Tea & coffee, 2 kg"` deze XML op.

```xml
<catalog>
  <product>
    <sku>001</sku>
    <title>Tea &amp; coffee, 2 kg</title>
  </product>
</catalog>
```

## Wat gebeurt er met ongebruikelijke kolomnamen?

Unieke koppen zoals `sku` worden elementnamen. Als een kop leeg, herhaald of buiten de ondersteunde naamregels valt, gebruikt elke waarde een veldelement, bijvoorbeeld `<field name="Unit price">12.50</field>`. Zo blijven spelling en kolomvolgorde behouden. Wijzig koppen in de [CSV-editor](/nl/tools/csv-editor/) als je import specifieke tags vereist.

## Een import voorbereiden

Waarden blijven tekst. Lege cellen leveren lege elementen op. Zet velden met het scheidingsteken of regeleinden tussen aanhalingstekens en verdubbel aanhalingstekens daarin. Lege regels worden overgeslagen. Elk record moet evenveel velden hebben.

Conversie gebeurt lokaal. De invoer is beperkt tot 256 KiB, 100 kolommen en 50.000 cellen; XML-uitvoer tot 2 MiB. Controleer een vereist schema met de [XML-schemavalidator](/nl/tools/xml-schema-validator/). Gebruik [XML naar CSV](/nl/tools/xml-to-csv-converter/) om rijen uit een bestaand document te halen.
