## Konverter CSV til XML

Lim inn et regnearkområde eller åpne en UTF-8 CSV- eller TSV-fil. Sjekk det oppdagede skilletegnet mot forhåndsvisningen. La overskriftsvalget være på hvis første rad inneholder kolonnenavn. Ellers blir første rad data og kolonnene heter `column1`, `column2` og så videre.

Rotelementet omslutter dokumentet. Hver datarad blir et underelement. For en produktkatalog, endre `rows` til `catalog` og `row` til `product`. Med overskriften `sku,title` gir posten `001,"Tea & coffee, 2 kg"` denne XML-en.

```xml
<catalog>
  <product>
    <sku>001</sku>
    <title>Tea &amp; coffee, 2 kg</title>
  </product>
</catalog>
```

## Hva skjer med uvanlige kolonnenavn?

Unike overskrifter som `sku` blir elementnavn. Hvis en overskrift er tom, gjentatt eller utenfor navnereglene som støttes, bruker hver verdi et feltelement, for eksempel `<field name="Unit price">12.50</field>`. Slik bevares skrivemåte og kolonnerekkefølge. Endre overskrifter i [CSV-redigereren](/no/tools/csv-editor/) hvis importen krever bestemte tagger.

## Forbered import

Verdier forblir tekst. Tomme celler gir tomme elementer. Sett felt med skilletegn eller linjeskift i anførselstegn og doble anførselstegn inni dem. Tomme linjer hoppes over. Hver post må ha like mange felt.

Konverteringen skjer lokalt. Inndata er begrenset til 256 KiB, 100 kolonner og 50 000 celler; XML-utdata til 2 MiB. Kontroller et påkrevd skjema med [XML-skemavalidatoren](/no/tools/xml-schema-validator/). For å hente rader fra et eksisterende dokument, bruk [XML til CSV](/no/tools/xml-to-csv-converter/).
