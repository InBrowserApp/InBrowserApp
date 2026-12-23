## Konvertera CSV till XML

Klistra in ett kalkylbladsområde eller öppna en UTF-8-kodad CSV- eller TSV-fil. Kontrollera den identifierade avgränsaren mot förhandsvisningen. Behåll rubrikalternativet på om första raden innehåller kolumnnamn. Annars blir första raden data och kolumnerna heter `column1`, `column2` och så vidare.

Rotelementet omsluter dokumentet. Varje datarad blir ett barnelement. För en produktkatalog, ändra `rows` till `catalog` och `row` till `product`. Med rubriken `sku,title` ger posten `001,"Tea & coffee, 2 kg"` denna XML.

```xml
<catalog>
  <product>
    <sku>001</sku>
    <title>Tea &amp; coffee, 2 kg</title>
  </product>
</catalog>
```

## Vad händer med ovanliga kolumnnamn?

Unika rubriker som `sku` blir elementnamn. Om en rubrik är tom, upprepad eller inte följer namnreglerna som stöds använder varje värde ett fältelement, till exempel `<field name="Unit price">12.50</field>`. Stavning och kolumnordning bevaras. Ändra rubriker i [CSV-redigeraren](/sv/tools/csv-editor/) om importen kräver särskilda taggar.

## Förbered en import

Värden förblir text. Tomma celler ger tomma element. Citera fält som innehåller avgränsare eller radbrytningar och dubblera citattecken i dem. Tomma rader hoppas över. Varje post måste ha samma antal fält.

Konverteringen sker lokalt. Indata är begränsade till 256 KiB, 100 kolumner och 50 000 celler; XML-utdata till 2 MiB. Kontrollera ett önskat schema med [XML-schemavalideraren](/sv/tools/xml-schema-validator/). För att hämta rader ur ett befintligt dokument, använd [XML till CSV](/sv/tools/xml-to-csv-converter/).
