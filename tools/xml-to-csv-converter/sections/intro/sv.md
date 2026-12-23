## Konvertera XML-poster till kalkylbladsrader

Klistra in XML eller öppna en UTF-8-fil. Konverteraren föreslår ett upprepat element. Kontrollera sökvägen och antalet träffar, välj komma, semikolon eller tabb och ladda ner resultatet. Bearbetningen sker i webbläsaren.

Med två `<item>`-element i `<catalog>` ger exempelvis `/catalog/item` två rader. En post som `<item id="007"><name>Tea</name></item>` ger `item/@id` och `item/name` med värdena `007` och `Tea`. Importera ID-kolumnen som text för att behålla inledande nollor.

## Hur hanteras nästlade XML-fält?

- Elementnamn bildar sökvägar avgränsade med `/`. Attribut börjar med `@`. Namnrymdsprefix behålls, medan namnrymdsdeklarationer utelämnas.
- Upprepade fält får separata kolumner som `item/tag` och `item/tag[2]`. Saknade värden och tomma fält visas som tomma celler. Kolumnerna följer ordningen då fälten först visas.
- Ett djupare radelement utesluter överordnade element och syskonelement. Exempelvis ger `/catalog/item/tag` en rad per tagg utan artikel-ID.

## Vad bör kontrolleras före öppning av CSV?

Fält med avgränsare, citattecken eller radbrytningar citeras automatiskt. För värden som kan köras som kalkylbladsformler erbjuder konverteraren en apostrof först, aktiverad som standard. Behåll den för okända data.

CSV fungerar bäst för regelbundna poster. Formatet kan inte bevara ordningen på text blandad med barnelement eller skilja saknade värden från tomma. För hierarkiska data, använd [XML till JSON](/sv/tools/xml-to-json-converter/). Redigera tabellen i [CSV-redigeraren](/sv/tools/csv-editor/).
